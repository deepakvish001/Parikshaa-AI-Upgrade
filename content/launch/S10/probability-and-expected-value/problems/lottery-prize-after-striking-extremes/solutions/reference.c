#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 998244353LL

static long long power(long long b, long long e) {
    long long r = 1;
    for (; e; e >>= 1, b = b * b % M)
        if (e & 1) r = r * b % M;
    return r;
}

static int up(const void* x, const void* y) {
    int a = *(const int*)x, b = *(const int*)y;
    return (a > b) - (a < b);
}

static long long fact[100005], inv[100005];

static long long choose(int x, int y) {
    return y >= 0 && y <= x ? fact[x] * inv[y] % M * inv[x - y] % M : 0;
}

int expected_prize(int n, int k, int* a) {
    qsort(a, n, sizeof(int), up);
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % M;
    inv[n] = power(fact[n], M - 2);
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % M;
    long long total = choose(n, k), answer = 0;
    for (int below = 1; below < n; below++) {
        int above = n - below;
        long long few_below = (choose(above, k) + below * choose(above, k - 1)) % M;
        long long few_above = (choose(below, k) + above * choose(below, k - 1)) % M;
        long long good = (total - few_below - few_above + 2 * M) % M;
        answer = (answer + (a[below] - a[below - 1]) * good) % M;
    }
    return (int)(answer * power(total, M - 2) % M);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", expected_prize(n, k, a));
    free(a);
    return 0;
}
