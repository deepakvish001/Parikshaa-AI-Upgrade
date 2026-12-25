#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define L 1000000
static int mu[L + 1], prefix_[L + 1], ready;

static long long floor_sum(long long n, long long m, long long a, long long b) {
    long long total = 0;
    while (1) {
        if (a >= m) total += (n - 1) * n / 2 * (a / m), a %= m;
        if (b >= m) total += n * (b / m), b %= m;
        long long top = a * n + b;
        if (top < m) return total;
        n = top / m;
        b = top % m;
        long long s = m;
        m = a;
        a = s;
    }
}
long long count_ratios(int n, long long a, long long b, long long c, long long d) {
    if (!ready) {
        mu[1] = 1;
        for (int i = 1; i <= L; i++)
            for (int x = 2 * i; x <= L; x += i) mu[x] -= mu[i];
        for (int x = 1; x <= L; x++) prefix_[x] = prefix_[x - 1] + mu[x];
        ready = 1;
    }
    long long total = 0;
    for (int g = 1; g <= n;) {
        int m = n / g;
        int last = n / m;
        long long upper = floor_sum(m, d, c, c);
        long long lower = floor_sum(m, b, a, a - 1);
        total += (long long)(prefix_[last] - prefix_[g - 1]) * (upper - lower);
        g = last + 1;
    }
    return total;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        long long a, b, c, d;
        if (scanf("%d %lld %lld %lld %lld", &n, &a, &b, &c, &d) != 5) return 0;
        printf("%lld\n", count_ratios(n, a, b, c, d));
    }
    return 0;
}
