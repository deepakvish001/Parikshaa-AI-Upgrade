#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long power(long long base, long long e) {
    long long result = 1;
    for (; e > 0; e >>= 1) {
        if (e & 1) result = result * base % 1000000007;
        base = base * base % 1000000007;
    }
    return result;
}

/* Sum over all k^n tickets of (number of places of p) squared, modulo 1000000007. */
long long total_prize(long long n, int k, const char* p) {
    const long long mod = 1000000007;
    int m = strlen(p);
    if (m > n) return 0;
    int* pi = (int*)calloc(m, sizeof(int));
    for (int i = 1; i < m; i++) {
        int j = pi[i - 1];
        while (j && p[i] != p[j]) j = pi[j - 1];
        pi[i] = j + (p[i] == p[j]);
    }
    long long starts = n - m + 1;
    long long single = starts % mod * power(k, n - m) % mod;
    long long pairs = 0;
    for (int border = pi[m - 1]; border; border = pi[border - 1]) {
        long long d = m - border;
        if (d < starts) pairs = (pairs + (starts - d) % mod * power(k, n - m - d)) % mod;
    }
    long long far = starts - m;
    if (far > 0) {
        long long x = far, y = far + 1;
        if (x % 2 == 0) x /= 2;
        else y /= 2;
        long long ways = (x % mod) * (y % mod) % mod;
        pairs = (pairs + ways * power(k, n - 2LL * m)) % mod;
    }
    free(pi);
    return (single + 2 * pairs) % mod;
}

int main(void) {
    static char p[200005];
    long long n;
    int k;
    if (scanf("%lld %d %200000s", &n, &k, p) != 3) return 0;
    printf("%lld\n", total_prize(n, k, p));
    return 0;
}
