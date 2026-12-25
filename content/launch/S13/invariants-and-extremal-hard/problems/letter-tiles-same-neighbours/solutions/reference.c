#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL
#define TOP 200000
static long long fact[TOP + 1], back[TOP + 1];

static void prepare(void) {
    fact[0] = 1;
    for (int i = 1; i <= TOP; i++) fact[i] = fact[i - 1] * i % MOD;
    long long r = 1, b = fact[TOP];
    for (long long e = MOD - 2; e; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    back[TOP] = r;
    for (int i = TOP; i > 0; i--) back[i - 1] = back[i] * i % MOD;
}

/* s uses the first k letters. Returns the number of reachable strings modulo MOD. */
long long count_rows(int k, const char* s) {
    if (fact[0] == 0) prepare();
    int n = (int)strlen(s), size = 0;
    char* stack = (char*)malloc(n + 1);
    for (int i = 0; i < n; i++) {
        if (size > 1 && stack[size - 2] == s[i]) size--;
        else stack[size++] = s[i];
    }
    free(stack);
    int steps = n - 1, trips = (n - size) / 2;
    long long total = 0, power = 1, before = 0;
    for (int i = 0; i <= trips; i++) {
        long long ways = fact[steps] * back[i] % MOD * back[steps - i] % MOD;
        total = (total + (ways - before) * power) % MOD;
        before = ways;
        power = power * (k - 1) % MOD;
    }
    return total < 0 ? total + MOD : total;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static char s[200005];
    while (t--) {
        int k;
        if (scanf("%d %200001s", &k, s) != 2) return 0;
        printf("%lld\n", count_rows(k, s));
    }
    return 0;
}
