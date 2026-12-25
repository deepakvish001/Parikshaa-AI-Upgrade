#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the number of reachable shelves modulo 1000000007. */
long long count_shelves(int k, const char* shelf) {
    const long long mod = 1000000007;
    int zeros = 0, packs = 0, run = 0;
    int n = (int)strlen(shelf);
    for (int i = 0; i <= n; i++) {
        if (i < n && shelf[i] == '1') {
            run++;
        } else {
            packs += run / k;
            zeros++;
            run = 0;
        }
    }
    zeros--;
    int top = packs + zeros;
    long long* fact = (long long*)malloc((top + 1) * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i % mod;
    long long base = fact[zeros] * fact[packs] % mod, inverse = 1;
    for (long long e = mod - 2; e > 0; e >>= 1) {
        if (e & 1) inverse = inverse * base % mod;
        base = base * base % mod;
    }
    long long answer = fact[top] * inverse % mod;
    free(fact);
    return answer;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    char* shelf = (char*)malloc(n + 1);
    scanf("%s", shelf);
    printf("%lld\n", count_shelves(k, shelf));
    free(shelf);
    return 0;
}
