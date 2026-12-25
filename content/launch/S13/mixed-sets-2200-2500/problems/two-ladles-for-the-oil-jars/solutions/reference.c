#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long common(long long a, long long b) {
    while (b != 0) {
        long long t = a % b;
        a = b;
        b = t;
    }
    return a;
}

static long long part[7000], other[7000];

long long best_ladles(int n, const long long* a) {
    long long prime[20], x = a[0], best = 0;
    int power_of[20], count = 0;
    for (long long p = 2; p * p <= x; p++) {
        int e = 0;
        while (x % p == 0) {
            x /= p;
            e++;
        }
        if (e > 0) {
            prime[count] = p;
            power_of[count++] = e;
        }
    }
    if (x > 1) {
        prime[count] = x;
        power_of[count++] = 1;
    }
    for (int i = 0; i < n; i++) best = common(best, a[i]);
    int total = 1;
    part[0] = 1; /* the ladle g */
    other[0] = 0; /* gcd of the jars that g does not divide, 0 when there are none */
    for (int f = 0; f < count; f++) {
        long long p = prime[f], low[50] = {0};
        int e = power_of[f];
        for (int i = 0; i < n; i++) {
            int t = 0;
            long long rest = a[i];
            while (t < e && rest % p == 0) {
                rest /= p;
                t++;
            }
            low[t] = common(low[t], a[i]);
        }
        int old = total;
        long long power = 1, away = 0;
        for (int t = 0; t < e; t++) {
            power *= p;
            away = common(away, low[t]);
            for (int i = 0; i < old; i++) {
                part[total] = part[i] * power;
                other[total++] = common(other[i], away);
            }
        }
    }
    for (int i = 0; i < total; i++) {
        long long small = part[i] < other[i] ? part[i] : other[i];
        if (small > best) best = small;
    }
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", best_ladles(n, a));
    free(a);
    return 0;
}
