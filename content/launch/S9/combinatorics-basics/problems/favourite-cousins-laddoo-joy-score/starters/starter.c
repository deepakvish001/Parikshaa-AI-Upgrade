#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
#define TOP 2000001
static long long fact[TOP], inv_fact[TOP];

void build(void) {
    fact[0] = 1;
    for (int i = 1; i < TOP; i++) fact[i] = fact[i - 1] * i % MOD;
    long long base = fact[TOP - 1], out = 1;
    for (long long e = MOD - 2; e > 0; e >>= 1, base = base * base % MOD)
        if (e & 1) out = out * base % MOD;
    inv_fact[TOP - 1] = out;
    for (int i = TOP - 1; i > 0; i--) inv_fact[i - 1] = inv_fact[i] * i % MOD;
}

long long total_joy(int n, int k, int m) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
