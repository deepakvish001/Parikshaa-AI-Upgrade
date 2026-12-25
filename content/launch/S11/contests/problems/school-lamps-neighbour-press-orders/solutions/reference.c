#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static long long power(long long b, long long e) {
    long long r = 1;
    for (; e; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

/* Returns the presses (-1 when the row can never be dark) and writes the ways. */
long long dark_plan(const char* s, long long* ways) {
    int n = (int)strlen(s);
    long long* fact = (long long*)malloc((n + 1) * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    int first = -1;
    long long total = 0, divisor = 1, inside = 1;
    for (int i = 0; i < n; i++) {
        if (s[i] == '1') {
            if (first < 0) {
                first = i;
            } else {
                int length = i - first;
                total += length;
                divisor = divisor * fact[length] % MOD;
                inside = inside * power(2, length - 1) % MOD;
                first = -1;
            }
        }
    }
    if (first >= 0) {
        free(fact);
        *ways = 0;
        return -1;
    }
    *ways = fact[total] * power(divisor, MOD - 2) % MOD * inside % MOD;
    free(fact);
    return total;
}

int main(void) {
    static char s[200005];
    if (scanf("%200000s", s) != 1) return 0;
    long long ways;
    long long total = dark_plan(s, &ways);
    if (total < 0) printf("-1\n");
    else printf("%lld %lld\n", total, ways);
    return 0;
}
