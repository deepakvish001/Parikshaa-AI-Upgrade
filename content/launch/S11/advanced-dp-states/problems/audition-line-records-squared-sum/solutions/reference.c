#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
static long long cnt[1 << 19], tot[1 << 19], sq[1 << 19], mul[1 << 19];

static void times(int v, long long f) {
    cnt[v] = cnt[v] * f % MOD;
    tot[v] = tot[v] * f % MOD;
    sq[v] = sq[v] * f % MOD;
    mul[v] = mul[v] * f % MOD;
}

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* a[i] is the voice level. Returns the sum of r*r over all 2^n choices, mod 1000000007. */
long long sum_squared_records(int n, const int* a) {
    static int sorted[100000];
    for (int i = 0; i < n; i++) sorted[i] = a[i];
    qsort(sorted, n, sizeof(int), by_value);
    int m = 0;
    for (int i = 0; i < n; i++)
        if (m == 0 || sorted[m - 1] != sorted[i]) sorted[m++] = sorted[i];
    int levels = 0;
    while ((1 << levels) < m) levels++;
    int size = 1 << levels;
    for (int v = 0; v < 2 * size; v++) mul[v] = 1;
    for (int i = 0; i < n; i++) {
        int lo = 0, hi = m - 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (sorted[mid] < a[i]) lo = mid + 1;
            else hi = mid;
        }
        int leaf = lo + size;
        long long c = 1, s = 0, q = 0;
        for (int shift = levels; shift > 0; shift--) {
            int node = leaf >> shift;
            if (mul[node] != 1) {
                times(2 * node, mul[node]);
                times(2 * node + 1, mul[node]);
                mul[node] = 1;
            }
            int child = leaf >> (shift - 1);
            if (child & 1) {
                c += cnt[child - 1];
                s += tot[child - 1];
                q += sq[child - 1];
            } else {
                times(child + 1, 2);
            }
        }
        cnt[leaf] = (2 * cnt[leaf] + c) % MOD;
        tot[leaf] = (2 * tot[leaf] + s + c) % MOD;
        sq[leaf] = (2 * sq[leaf] + q + 2 * s + c) % MOD;
        for (int node = leaf >> 1; node > 0; node >>= 1) {
            cnt[node] = (cnt[2 * node] + cnt[2 * node + 1]) % MOD;
            tot[node] = (tot[2 * node] + tot[2 * node + 1]) % MOD;
            sq[node] = (sq[2 * node] + sq[2 * node + 1]) % MOD;
        }
    }
    return sq[1];
}

int main(void) {
    static int a[100000];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", sum_squared_records(n, a));
    return 0;
}
