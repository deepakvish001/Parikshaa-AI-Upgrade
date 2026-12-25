#include <stdio.h>
#include <stdlib.h>
#include <time.h>

#define P 1000000007LL

long long inverse(long long v) {
    long long r = 1, e = P - 2;
    v = (v % P + P) % P;
    while (e) {
        if (e & 1) r = r * v % P;
        v = v * v % P;
        e >>= 1;
    }
    return r;
}

/* tile i is at x[i] with the number y[i]; write a, b, c into rule. */
void find_rule(int n, const long long* x, const long long* y, long long* rule) {
    srand((unsigned)time(NULL) ^ (unsigned)clock());
    while (1) {
        int i = rand() % n, j = rand() % n, k = rand() % n;
        if (i == j || j == k || i == k) continue;
        long long s1 = (y[j] - y[i] + P) % P * inverse(x[j] - x[i]) % P;
        long long s2 = (y[k] - y[j] + P) % P * inverse(x[k] - x[j]) % P;
        long long a = (s2 - s1 + P) % P * inverse(x[k] - x[i]) % P;
        long long b = (s1 - a * ((x[i] + x[j]) % P) % P + P) % P;
        long long c = (y[i] - x[i] * ((b + a * x[i]) % P) % P + P) % P;
        int fits = 0;
        for (int t = 0; t < n; t++) fits += ((a * x[t] + b) % P * x[t] + c) % P == y[t];
        if (fits >= n / 2 + 2) {
            rule[0] = a;
            rule[1] = b;
            rule[2] = c;
            return;
        }
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* y = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &y[i]);
    long long rule[3];
    find_rule(n, x, y, rule);
    printf("%lld %lld %lld\n", rule[0], rule[1], rule[2]);
    return 0;
}
