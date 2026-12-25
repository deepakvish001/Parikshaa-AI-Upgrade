#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
static long long fact[200005], inv[200005];

static long long ways(int dx, int dy) {
    return fact[dx + dy] * inv[dx] % MOD * inv[dy] % MOD;
}

static int by_point(const void* a, const void* b) {
    const int* p = (const int*)a;
    const int* q = (const int*)b;
    return p[0] != q[0] ? p[0] - q[0] : p[1] - q[1];
}

/* traps holds x0, y0, x1, y1, ... Returns the paths with at most one trap, modulo 1000000007. */
long long safe_paths(int w, int h, int k, const int* traps) {
    int size = w + h + 1;
    fact[0] = 1;
    for (int i = 1; i < size; i++) fact[i] = fact[i - 1] * i % MOD;
    long long base = fact[size - 1], e = MOD - 2, r = 1;
    while (e) {
        if (e & 1) r = r * base % MOD;
        base = base * base % MOD;
        e >>= 1;
    }
    inv[size - 1] = r;
    for (int i = size - 1; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    int m = k + 1;
    int* p = (int*)malloc(2 * m * sizeof(int));
    for (int i = 0; i < 2 * k; i++) p[i] = traps[i];
    p[2 * k] = w;
    p[2 * k + 1] = h;
    qsort(p, m, 2 * sizeof(int), by_point);
    long long* first = (long long*)malloc(m * sizeof(long long));
    long long* second = (long long*)malloc(m * sizeof(long long));
    for (int i = 0; i < m; i++) {
        int x = p[2 * i], y = p[2 * i + 1];
        long long once = 0, twice = 0;
        for (int j = 0; j < i; j++) {
            if (p[2 * j + 1] > y) continue;
            long long way = ways(x - p[2 * j], y - p[2 * j + 1]);
            once = (once + first[j] * way) % MOD;
            twice = (twice + second[j] * way) % MOD;
        }
        first[i] = (ways(x, y) - once + MOD) % MOD;
        second[i] = (once - twice + MOD) % MOD;
    }
    long long answer = (first[m - 1] + second[m - 1]) % MOD;
    free(p);
    free(first);
    free(second);
    return answer;
}

int main(void) {
    int w, h, k;
    if (scanf("%d %d %d", &w, &h, &k) != 3) return 0;
    int* traps = (int*)malloc((2 * k + 1) * sizeof(int));
    for (int i = 0; i < 2 * k; i++) scanf("%d", &traps[i]);
    printf("%lld\n", safe_paths(w, h, k, traps));
    free(traps);
    return 0;
}
