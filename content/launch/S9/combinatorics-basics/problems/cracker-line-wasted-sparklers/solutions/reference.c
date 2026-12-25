#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
static long long fact[200005], inv[200005];

long long power(long long b, long long e) {
    long long out = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) out = out * b % MOD;
    return out;
}

long long choose(int a, int b) {
    if (a < 0 || b < 0 || b > a) return 0;
    return fact[a] * inv[b] % MOD * inv[a - b] % MOD;
}

long long total_waste(const char* s, int r) {
    int n = strlen(s);
    int q = 0;
    for (int i = 0; i < n; i++)
        if (s[i] == '?') q++;
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[n] = power(fact[n], MOD - 2);
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    long long fixed_fixed = choose(q, r), mark_fixed = choose(q - 1, r - 1);
    long long fixed_mark = choose(q - 1, r), mark_mark = choose(q - 2, r - 1);
    long long ones = 0, marks = 0, total = 0;
    for (int i = 0; i < n; i++) {
        if (s[i] == '0') {
            total = (total + ones * fixed_fixed + marks * mark_fixed) % MOD;
        } else if (s[i] == '?') {
            total = (total + ones * fixed_mark + marks * mark_mark) % MOD;
            marks++;
        } else {
            ones++;
        }
    }
    return total;
}

int main(void) {
    static char s[200005];
    int n, r;
    if (scanf("%d %d %200004s", &n, &r, s) != 3) return 0;
    printf("%lld\n", total_waste(s, r));
    return 0;
}
