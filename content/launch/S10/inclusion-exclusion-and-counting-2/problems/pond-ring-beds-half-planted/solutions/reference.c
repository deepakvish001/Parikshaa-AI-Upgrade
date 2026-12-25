#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static long long power(long long base, long long e) {
    long long result = 1;
    for (; e > 0; e >>= 1, base = base * base % MOD)
        if (e & 1) result = result * base % MOD;
    return result;
}

static int by_bed(const void* a, const void* b) {
    return ((const int*)a)[0] - ((const int*)b)[0];
}

long long count_plantings(int n, int k, int m, int beds[][2]) {
    long long other = k - 1;
    if (m == 0) return (power(other, n) + (n % 2 == 0 ? other : MOD - other)) % MOD;
    qsort(beds, m, sizeof(beds[0]), by_bed);
    long long share = power(k, MOD - 2), total = 1;
    for (int i = 0; i < m; i++) {
        int p = beds[i][0], c = beds[i][1];
        int q = beds[(i + 1) % m][0], d = beds[(i + 1) % m][1];
        long long gap = ((long long)q - p - 1 + n) % n;
        long long sign = (gap + 1) % 2 == 0 ? 1 : -1;
        long long extra = c == d ? sign * other : -sign;
        long long ways = (power(other, gap + 1) + extra + MOD) % MOD * share % MOD;
        total = total * ways % MOD;
    }
    return total;
}

int main(void) {
    static int beds[50005][2];
    int n, k, m;
    if (scanf("%d %d %d", &n, &k, &m) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d", &beds[i][0], &beds[i][1]);
    printf("%lld\n", count_plantings(n, k, m, beds));
    return 0;
}
