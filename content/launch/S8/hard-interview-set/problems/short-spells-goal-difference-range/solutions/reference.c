#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

static int first_at_least(const long long* v, int size, long long x) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (v[mid] < x) lo = mid + 1; else hi = mid;
    }
    return lo;
}

static void add(int* tree, int size, int at, int by) {
    for (; at <= size; at += at & -at) tree[at] += by;
}

static int below(const int* tree, int at) {
    int total = 0;
    for (; at > 0; at &= at - 1) total += tree[at];
    return total;
}

long long count_spells(const int* d, int n, int K, long long L, long long R) {
    long long* prefix = (long long*)malloc((n + 1) * sizeof(long long));
    long long* values = (long long*)malloc((n + 1) * sizeof(long long));
    prefix[0] = 0;
    for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + d[i];
    memcpy(values, prefix, (n + 1) * sizeof(long long));
    qsort(values, n + 1, sizeof(long long), by_value);
    int size = 0;
    for (int i = 0; i <= n; i++)
        if (size == 0 || values[size - 1] != values[i]) values[size++] = values[i];
    int* tree = (int*)calloc(size + 1, sizeof(int));
    long long answer = 0;
    add(tree, size, first_at_least(values, size, 0) + 1, 1);
    for (int j = 1; j <= n; j++) {
        if (j > K) add(tree, size, first_at_least(values, size, prefix[j - K - 1]) + 1, -1);
        int high = first_at_least(values, size, prefix[j] - L + 1);
        int low = first_at_least(values, size, prefix[j] - R);
        answer += below(tree, high) - below(tree, low);
        add(tree, size, first_at_least(values, size, prefix[j]) + 1, 1);
    }
    free(prefix);
    free(values);
    free(tree);
    return answer;
}

int main(void) {
    int n, K;
    long long L, R;
    if (scanf("%d %d %lld %lld", &n, &K, &L, &R) != 4) return 0;
    int* d = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    printf("%lld\n", count_spells(d, n, K, L, R));
    free(d);
    return 0;
}
