#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static long long fact[400005], inverse[400005];
static int other[400005], waiting[400005], freed[400005];

static long long regions(int f) {
    if (f % 2) return 0;
    return fact[f] * inverse[f / 2] % MOD * inverse[f / 2 + 1] % MOD;
}

long long count_tyings(int n, int m, int ties[][2]) {
    fact[0] = 1;
    for (int i = 1; i <= n + 1; i++) fact[i] = fact[i - 1] * i % MOD;
    long long result = 1, base = fact[n + 1];
    for (long long e = MOD - 2; e > 0; e >>= 1, base = base * base % MOD)
        if (e & 1) result = result * base % MOD;
    inverse[n + 1] = result;
    for (int i = n + 1; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
    for (int i = 0; i < m; i++) {
        other[ties[i][0]] = ties[i][1];
        other[ties[i][1]] = ties[i][0];
    }
    long long total = 1;
    int depth = 0;
    for (int peg = 1; peg <= n; peg++) {
        int mate = other[peg];
        if (mate == 0) freed[depth]++;
        else if (mate > peg) {
            waiting[depth++] = mate;
            freed[depth] = 0;
        } else {
            if (waiting[depth - 1] != peg) return 0;
            total = total * regions(freed[depth--]) % MOD;
        }
    }
    return total * regions(freed[0]) % MOD;
}

int main(void) {
    static int ties[50005][2];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d", &ties[i][0], &ties[i][1]);
    printf("%lld\n", count_tyings(n, m, ties));
    return 0;
}
