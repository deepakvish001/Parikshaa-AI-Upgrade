#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static long long fact[200301], inverse[200301];

static long long choose(int a, int b) {
    return fact[a] * inverse[b] % MOD * inverse[a - b] % MOD;
}

static int by_point(const void* a, const void* b) {
    const int* p = (const int*)a;
    const int* q = (const int*)b;
    return p[0] != q[0] ? p[0] - q[0] : p[1] - q[1];
}

long long count_routes(int n, int m, int t, int k, int pots[][2]) {
    static long long link[300][300], after[300], chain[300], longer[300], sums[301];
    int top = n + m > k ? n + m : k;
    fact[0] = 1;
    for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i % MOD;
    long long result = 1, base = fact[top];
    for (long long e = MOD - 2; e > 0; e >>= 1, base = base * base % MOD)
        if (e & 1) result = result * base % MOD;
    inverse[top] = result;
    for (int i = top; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
    qsort(pots, k, sizeof(pots[0]), by_point);
    for (int i = 0; i < k; i++) {
        int x = pots[i][0], y = pots[i][1];
        for (int j = 0; j < i; j++) {
            int px = pots[j][0], py = pots[j][1];
            link[i][j] = py <= y ? choose(x - px + y - py, x - px) : 0;
        }
        after[i] = choose(n - x + m - y, n - x);
        chain[i] = choose(x + y, x);
    }
    sums[0] = choose(n + m, n);
    for (int size = 1; size <= k; size++) {
        long long sum = 0;
        for (int i = 0; i < k; i++) sum = (sum + chain[i] * after[i]) % MOD;
        sums[size] = sum;
        for (int i = 0; i < k; i++) {
            longer[i] = 0;
            for (int j = 0; j < i; j++) longer[i] = (longer[i] + chain[j] * link[i][j]) % MOD;
        }
        for (int i = 0; i < k; i++) chain[i] = longer[i];
    }
    long long total = 0;
    for (int j = t; j <= k; j++) {
        long long term = choose(j, t) * sums[j] % MOD;
        total = (total + ((j - t) % 2 == 0 ? term : MOD - term)) % MOD;
    }
    return total;
}

int main(void) {
    static int pots[300][2];
    int n, m, k, t;
    if (scanf("%d %d %d %d", &n, &m, &k, &t) != 4) return 0;
    for (int i = 0; i < k; i++) scanf("%d %d", &pots[i][0], &pots[i][1]);
    printf("%lld\n", count_routes(n, m, t, k, pots));
    return 0;
}
