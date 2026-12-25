#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static long long fact[400005], inverse[400005];

static long long walks(int dx, int dy) {
    return fact[dx + dy] * inverse[dx] % MOD * inverse[dy] % MOD;
}

long long count_walks(int n, int m, int x1, int y1, int x2, int y2) {
    if (x1 == 0 && y1 == 0) return 0;
    int top = n + m;
    fact[0] = 1;
    for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i % MOD;
    long long result = 1, base = fact[top];
    for (long long e = MOD - 2; e > 0; e >>= 1, base = base * base % MOD)
        if (e & 1) result = result * base % MOD;
    inverse[top] = result;
    for (int i = top; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
    long long total = walks(n, m);
    if (x1 > 0)
        for (int y = y1; y <= y2; y++)
            total = (total + MOD - walks(x1 - 1, y) * walks(n - x1, m - y) % MOD) % MOD;
    if (y1 > 0)
        for (int x = x1; x <= x2; x++)
            total = (total + MOD - walks(x, y1 - 1) * walks(n - x, m - y1) % MOD) % MOD;
    return total;
}

int main(void) {
    int n, m, x1, y1, x2, y2;
    if (scanf("%d %d %d %d %d %d", &n, &m, &x1, &y1, &x2, &y2) != 6) return 0;
    printf("%lld\n", count_walks(n, m, x1, y1, x2, y2));
    return 0;
}
