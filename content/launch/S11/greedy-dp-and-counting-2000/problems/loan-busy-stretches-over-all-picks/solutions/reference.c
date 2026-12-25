#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static long long fact[40005], inv[40005], rec[40005];
static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

static long long choose(int m, int k) {
    return m >= k ? fact[m] * inv[k] % MOD * inv[m - k] % MOD : 0;
}

/* Loan i is open on days l[i]..r[i]. Return the sum modulo 1000000007. */
long long total_stretches(int n, int k, int* l, int* r) {
    fact[0] = inv[0] = fact[1] = inv[1] = rec[1] = 1;
    for (int i = 2; i <= n; i++) {
        rec[i] = MOD - (MOD / i) * rec[MOD % i] % MOD;
        fact[i] = fact[i - 1] * i % MOD;
        inv[i] = inv[i - 1] * rec[i] % MOD;
    }
    qsort(l, n, sizeof(int), by_value);
    qsort(r, n, sizeof(int), by_value);
    long long total = 0;
    int gone = 0;
    for (int i = 0, j = 0; i < n; i = j) {
        int day = l[i];
        while (j < n && l[j] == day) j++;
        while (gone < n && r[gone] < day - 1) gone++;
        int before = i - gone;
        total = (total + choose(n - before, k) - choose(n - before - (j - i), k) + MOD) % MOD;
    }
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* l = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &l[i], &r[i]);
    printf("%lld\n", total_stretches(n, k, l, r));
    free(l);
    free(r);
    return 0;
}
