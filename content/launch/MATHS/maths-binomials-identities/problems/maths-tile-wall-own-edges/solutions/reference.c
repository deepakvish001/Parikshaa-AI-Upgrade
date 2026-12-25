#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 1000000007LL
static long long fact[100005], inv[100005];

static long long power(long long b, long long e) {
    long long r = 1;
    while (e) {
        if (e & 1) r = r * b % M;
        b = b * b % M;
        e >>= 1;
    }
    return r;
}

static long long choose(int a, int b) {
    if (b < 0 || b > a) return 0;
    return fact[a] * inv[b] % M * inv[a - b] % M;
}

/* left[i] and right[i] are the edge numbers of row i (index 0 is 0). */
long long wall_tile(int n, int k, const int* left, const int* right) {
    if (k == 0) return left[n];
    if (k == n) return right[n];
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % M;
    inv[n] = power(fact[n], M - 2);
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % M;
    long long total = 0;
    for (int i = 1; i < n; i++) {
        total = (total + left[i] * choose(n - i - 1, k - 1) + right[i] * choose(n - i - 1, k - i)) % M;
    }
    return total;
}

static int left_edge[100005], right_edge[100005];

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 1; i <= n; i++) scanf("%d", &left_edge[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &right_edge[i]);
    printf("%lld\n", wall_tile(n, k, left_edge, right_edge));
    return 0;
}
