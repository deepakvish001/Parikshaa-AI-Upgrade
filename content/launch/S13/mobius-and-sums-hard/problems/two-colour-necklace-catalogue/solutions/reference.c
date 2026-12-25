#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

long long power(long long base, long long e) {
    long long r = 1;
    for (base %= MOD; e > 0; e >>= 1, base = base * base % MOD) {
        if (e & 1) r = r * base % MOD;
    }
    return r;
}

long long* numbers(int size) {
    return (long long*)calloc(size + 1, sizeof(long long));
}

/* Return the number of necklaces with 1..a red and 1..b blue beads, modulo MOD. */
long long count_necklaces(int a, int b) {
    long long* fact = numbers(a + b);
    fact[0] = 1;
    for (int i = 1; i <= a + b; i++) fact[i] = fact[i - 1] * i % MOD;
    int top = a > b ? a : b, most = a < b ? a : b;
    long long *under = numbers(top), *inverse = numbers(top), *ones = numbers(top);
    under[top] = power(fact[top], MOD - 2); /* under[i] = 1 / i! */
    for (int i = top; i >= 1; i--) under[i - 1] = under[i] * i % MOD;
    for (int i = 1; i <= top; i++) {
        inverse[i] = under[i] * fact[i - 1] % MOD;
        ones[i] = (ones[i - 1] + inverse[i]) % MOD;
    }
    int* phi = (int*)malloc((most + 1) * sizeof(int));
    for (int i = 0; i <= most; i++) phi[i] = i;
    for (int p = 2; p <= most; p++) {
        if (phi[p] != p) continue;
        for (int j = p; j <= most; j += p) phi[j] -= phi[j] / p;
    }
    long long total = 0;
    for (int g = 1; g <= most; g++) {
        int y = b / g;
        long long rows = 0;
        for (int x = a / g; x >= 1; x--) {
            rows = (rows + fact[x + y] * (under[x] * inverse[x] % MOD)) % MOD;
        }
        rows = (rows * under[y] - ones[a / g] + MOD) % MOD;
        total = (total + phi[g] * inverse[g] % MOD * rows) % MOD;
    }
    free(fact);
    free(under);
    free(inverse);
    free(ones);
    free(phi);
    return total;
}

int main(void) {
    int a, b;
    if (scanf("%d %d", &a, &b) != 2) return 0;
    printf("%lld\n", count_necklaces(a, b));
    return 0;
}
