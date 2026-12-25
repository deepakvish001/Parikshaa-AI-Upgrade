#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

static int lower_at(const long long* a, int size, long long x) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

long long rising_stretches(long long start, long long bottom, int n, const int* delta) {
    long long gap = start - bottom;
    long long* pre = (long long*)calloc(n + 1, sizeof(long long));
    long long* values = (long long*)malloc((n + 1) * sizeof(long long));
    long long* low_values = (long long*)malloc((n + 1) * sizeof(long long));
    int* low_at = (int*)malloc((n + 1) * sizeof(int));
    int* key = (int*)calloc(n + 1, sizeof(int));
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* next = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + delta[i];
    memcpy(values, pre, (n + 1) * sizeof(long long));
    qsort(values, n + 1, sizeof(long long), by_value);
    int m = 0, size = 0;
    for (int i = 0; i <= n; i++)
        if (m == 0 || values[m - 1] != values[i]) values[m++] = values[i];
    long long total = 0;
    for (int r = 1; r <= n; r++) {
        while (size > 0 && low_values[size - 1] >= pre[r - 1]) size--;
        low_values[size] = pre[r - 1];
        low_at[size++] = r - 1;
        int k = lower_at(low_values, size, pre[r] - gap);
        int last = k > 0 ? low_at[k - 1] + 1 : 0;
        total += last;
        key[r] = lower_at(values, m, pre[r]);
        if (last > 0) {
            next[r] = head[last];
            head[last] = r;
        }
    }
    int* tree = (int*)calloc(m + 1, sizeof(int));
    for (int t = 1; t <= n; t++) {
        for (int i = lower_at(values, m, pre[t - 1]) + 1; i <= m; i += i & -i) tree[i]++;
        for (int i = key[t]; i > 0; i &= i - 1) total += tree[i];
        for (int q = head[t]; q > 0; q = next[q])
            for (int i = key[q]; i > 0; i &= i - 1) total -= tree[i];
    }
    return total;
}

int main(void) {
    int n;
    long long start, bottom;
    if (scanf("%d %lld %lld", &n, &start, &bottom) != 3) return 0;
    int* delta = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &delta[i]);
    printf("%lld\n", rising_stretches(start, bottom, n, delta));
    return 0;
}
