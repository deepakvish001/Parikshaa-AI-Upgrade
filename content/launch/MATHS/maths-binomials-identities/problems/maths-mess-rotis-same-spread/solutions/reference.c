#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 1000000007LL
static long long fact[300005], inv_[300005];

static long long power(long long b, long long e) {
    long long r = 1;
    while (e) {
        if (e & 1) r = r * b % M;
        b = b * b % M;
        e >>= 1;
    }
    return r;
}

static long long choose(long long a, long long b) {
    return fact[a] * inv_[b] % M * inv_[a - b] % M;
}

/* l holds the n minimum amounts. Returns the number of ways modulo 1000000007. */
long long roti_plans(int n, int S, int c, const int* l) {
    long long left = S;
    for (int i = 0; i < n; i++) left -= l[i];
    if (left < 0 || left > (long long)n * c) return 0;
    int size = n + (int)left + 1;
    fact[0] = 1;
    for (int i = 1; i < size; i++) fact[i] = fact[i - 1] * i % M;
    inv_[size - 1] = power(fact[size - 1], M - 2);
    for (int i = size - 1; i > 0; i--) inv_[i - 1] = inv_[i] * i % M;
    long long total = 0;
    long long top = left / (c + 1LL);
    if (top > n) top = n;
    for (long long j = 0; j <= top; j++) {
        long long rest = left - j * (c + 1LL);
        long long term = choose(n, j) * choose(rest + n - 1, n - 1) % M;
        total = (total + (j % 2 ? M - term : term)) % M;
    }
    return total;
}

static int amounts[100005];

int main(void) {
    int n, S, c;
    if (scanf("%d %d %d", &n, &S, &c) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &amounts[i]);
    printf("%lld\n", roti_plans(n, S, c, amounts));
    return 0;
}
