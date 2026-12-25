#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
#define TOP 1000001
static long long fact[TOP], inv_fact[TOP], inverse[TOP];

void build(void) {
    fact[0] = fact[1] = inv_fact[0] = inv_fact[1] = inverse[1] = 1;
    for (int i = 2; i < TOP; i++) {
        inverse[i] = (MOD - MOD / i) * inverse[MOD % i] % MOD;
        fact[i] = fact[i - 1] * i % MOD;
        inv_fact[i] = inv_fact[i - 1] * inverse[i] % MOD;
    }
}

long long choose(int a, int b) {
    if (b < 0 || b > a) return 0;
    return fact[a] * inv_fact[b] % MOD * inv_fact[a - b] % MOD;
}

long long count_rings(int n, int m, int b) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
