#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long values[100005], tree[100005], current[100005];

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return x < y ? -1 : x > y;
}

static int below(int m, long long x) {
    int lo = 0, hi = m;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (values[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int count_strips(int n, long long D, const long long* a) {
    const long long MOD = 1000000007;
    for (int i = 0; i < n; i++) values[i] = a[i];
    qsort(values, n, sizeof(long long), by_value);
    int m = 0;
    for (int i = 0; i < n; i++) if (m == 0 || values[m - 1] != values[i]) values[m++] = values[i];
    long long total = 0;
    for (int k = 0; k < n; k++) {
        long long x = a[k];
        int p = below(m, x);
        int lo = below(m, x - D + 1);
        int hi = below(m, x + D);
        long long near = 0;
        if (hi > lo) {
            for (int i = hi; i > 0; i -= i & -i) near += tree[i];
            for (int i = lo; i > 0; i -= i & -i) near -= tree[i];
        }
        long long fresh = ((1 + total - near) % MOD + MOD) % MOD;
        long long change = (fresh - current[p] + MOD) % MOD;
        current[p] = fresh;
        total = (total + change) % MOD;
        for (int i = p + 1; i <= m; i += i & -i) tree[i] += change;
    }
    return (int)total;
}

int main(void) {
    static long long a[100005];
    int n;
    long long D;
    if (scanf("%d %lld", &n, &D) != 2) return 0;
    for (int i = 0; i < n; i++) if (scanf("%lld", &a[i]) != 1) return 0;
    printf("%d\n", count_strips(n, D, a));
    return 0;
}
