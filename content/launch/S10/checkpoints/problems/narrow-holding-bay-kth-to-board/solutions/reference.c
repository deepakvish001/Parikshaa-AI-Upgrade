#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 1000000007LL

static long long fact[600005], inv[600005];

static long long choose_of(int a, int b) {
    if (b < 0 || b > a) return 0;
    return fact[a] * inv[b] % M * inv[a - b] % M;
}

/* Count the boarding orders with passenger x at place k, modulo 1000000007. */
long long boarding_orders(int n, int x, int k) {
    int top = 2 * n;
    fact[0] = 1;
    for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i % M;
    long long base = fact[top], power = M - 2, result = 1;
    while (power > 0) {
        if (power & 1) result = result * base % M;
        base = base * base % M;
        power >>= 1;
    }
    inv[top] = result;
    for (int i = top; i > 0; i--) inv[i - 1] = inv[i] * i % M;
    long long total = 0;
    int from = k - 1 - (n - x);
    if (from < 0) from = 0;
    for (int d = from; d < (x < k ? x : k); d++) {
        long long before = (choose_of(x - 1 + d, d) - choose_of(x - 1 + d, d - 1) + M) % M;
        int m = k - 1 - d;
        long long inside = (choose_of(2 * m, m) - choose_of(2 * m, m - 1) + M) % M;
        int u = n - x - m;
        int h = x - 1 - d;
        long long after = (choose_of(2 * u + h, u) - choose_of(2 * u + h, u - 1) + M) % M;
        total = (total + before * inside % M * after) % M;
    }
    return total;
}

int main(void) {
    int n, x, k;
    if (scanf("%d %d %d", &n, &x, &k) != 3) return 0;
    printf("%lld\n", boarding_orders(n, x, k));
    return 0;
}
