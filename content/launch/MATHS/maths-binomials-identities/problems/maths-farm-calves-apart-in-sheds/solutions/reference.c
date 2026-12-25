#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 1000000007LL

static long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % M)
        if (e & 1) r = r * b % M;
    return r;
}

long long count_sheds(int n, int k, int d) {
    if (k > n) return 0;
    if (n < d) return k == n ? 1 : 0;
    int size = n - d + 1, groups = k - d + 1;
    if (groups <= 0) return 0;
    long long* fact = (long long*)malloc((groups + 1) * sizeof(long long));
    long long* inv = (long long*)malloc((groups + 1) * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i <= groups; i++) fact[i] = fact[i - 1] * i % M;
    inv[groups] = power(fact[groups], M - 2);
    for (int i = groups; i > 0; i--) inv[i - 1] = inv[i] * i % M;
    long long total = 0;
    for (int i = 0; i <= groups; i++) {
        long long term = inv[i] * inv[groups - i] % M * power(groups - i, size) % M;
        total = (i % 2 ? total - term + M : total + term) % M;
    }
    free(fact);
    free(inv);
    return total;
}

int main(void) {
    int n, k, d;
    if (scanf("%d %d %d", &n, &k, &d) != 3) return 0;
    printf("%lld\n", count_sheds(n, k, d));
    return 0;
}
