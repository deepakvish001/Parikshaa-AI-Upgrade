#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 1000000007LL

static long long inverse_of[200005];

static long long power(long long x, long long e) {
    long long result = 1;
    for (; e; e >>= 1, x = x * x % M)
        if (e & 1) result = result * x % M;
    return result;
}

/* Return the number of allowed plans modulo 1000000007. */
long long bag_plans(int n, int k) {
    long long total = 0, ways = 1;
    int top = n < k ? n : k;
    for (int i = 0; i <= top; i++) {
        long long term = ways * power(k - i, n - i) % M;
        total = (total + (i % 2 ? M - term : term)) % M;
        ways = ways * (k - i) % M * (n - i) % M * inverse_of[i + 1] % M;
    }
    return total;
}

int main(void) {
    inverse_of[1] = 1;
    for (int x = 2; x < 200002; x++) inverse_of[x] = (M - M / x) * inverse_of[M % x] % M;
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, k;
        if (scanf("%d %d", &n, &k) != 2) return 0;
        printf("%lld\n", bag_plans(n, k));
    }
    return 0;
}
