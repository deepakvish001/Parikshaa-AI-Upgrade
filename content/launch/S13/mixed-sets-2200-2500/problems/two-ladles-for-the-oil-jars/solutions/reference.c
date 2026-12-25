#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long common(long long a, long long b) {
    while (b != 0) {
        long long t = a % b;
        a = b;
        b = t;
    }
    return a;
}

/* one entry for each divisor g built so far: the gcd of the jars that g does not divide, 0 when there are none */
static long long forced[110000];

long long best_ladles(int n, const long long* a) {
    const long long MOD = 998244353;
    long long x = a[0], biggest = 0, sum = 0;
    int total = 1;
    forced[0] = 0;
    for (long long p = 2; p <= 1000; p++) {
        int e = 0;
        while (x % p == 0) {
            x /= p;
            e++;
        }
        if (e == 0) continue;
        long long low[64] = {0}; /* low[t]: gcd of the jars with exactly t factors p; low[e]: with e or more */
        for (int i = 1; i < n; i++) {
            long long rest = a[i];
            int t = 0;
            while (t < e && rest % p == 0) {
                rest /= p;
                t++;
            }
            low[t] = common(low[t], a[i]);
        }
        int old = total;
        long long away = 0;
        for (int t = 0; t < e; t++) {
            away = common(away, low[t]);
            for (int i = 0; i < old; i++) forced[total++] = common(forced[i], away);
        }
    }
    for (int i = 1; i < n; i++)
        if (a[i] > biggest) biggest = a[i];
    for (int i = 0; i < total; i++) sum = (sum + (forced[i] > 0 ? forced[i] : biggest)) % MOD;
    return sum;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", best_ladles(n, a));
    free(a);
    return 0;
}
