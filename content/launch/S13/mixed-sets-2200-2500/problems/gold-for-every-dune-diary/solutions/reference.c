#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

/* gold[k] is paid for exactly k different dunes, k = 1..n+1 (gold[0] is not used). */
long long diary_gold(int n, int d, const long long* gold) {
    if (d < 0) d = -d;
    if (d > n || (n - d) % 2 == 1) return 0;
    long long* inverse = (long long*)calloc(n + 2, sizeof(long long));
    long long* row = (long long*)calloc(n + 1, sizeof(long long));
    long long* pre = (long long*)calloc(n + 2, sizeof(long long));
    long long* inside = (long long*)calloc(n + 3, sizeof(long long));
    inverse[1] = 1;
    for (int i = 2; i <= n; i++) inverse[i] = (MOD - MOD / i) * inverse[MOD % i] % MOD;
    row[0] = 1;
    for (int i = 0; i < n; i++) row[i + 1] = row[i] * (n - i) % MOD * inverse[i + 1] % MOD;
    for (int i = 0; i <= n; i++) pre[i + 1] = pre[i] + row[i];
    int middle = (n + d) / 2;
    long long total = 0;
    for (int k = d + 1; k <= n + 1; k++) {
        int period = k + 1, starts = k - d;
        long long direct = 0, mirrored = 0;
        for (int i = middle % period - period; i <= n; i += period) {
            if (i >= 0) direct += row[i];
            int lo = i + 1 > 0 ? i + 1 : 0, hi = i + starts < n ? i + starts : n;
            if (lo <= hi) mirrored += pre[hi + 1] - pre[lo];
        }
        inside[k + 1] = ((direct % MOD * starts - mirrored) % MOD + MOD) % MOD;
        long long exact = inside[k + 1] - 2 * inside[k] + inside[k - 1];
        total = (total + exact * gold[k]) % MOD;
    }
    free(inverse);
    free(row);
    free(pre);
    free(inside);
    return (total + MOD) % MOD;
}

int main(void) {
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 0;
    long long* gold = (long long*)calloc(n + 2, sizeof(long long));
    for (int k = 1; k <= n + 1; k++) scanf("%lld", &gold[k]);
    printf("%lld\n", diary_gold(n, d, gold));
    free(gold);
    return 0;
}
