#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* all x, y >= 1 with p * x + q * y <= m: add (a * i + b) / c over 0 <= i < k */
long long pairs(long long m, long long p, long long q) {
    long long k = m / p, found = 0;
    if (k == 0) return 0;
    long long a = p, b = m - p * k, c = q;
    while (1) {
        if (a >= c) {
            found += k * (k - 1) / 2 * (a / c);
            a %= c;
        }
        if (b >= c) {
            found += k * (b / c);
            b %= c;
        }
        long long last = a * k + b;
        if (last < c) return found;
        k = last / c;
        b = last % c;
        long long t = a;
        a = c;
        c = t;
    }
}

/* Return the number of different ratios x : y with p * x + q * y <= n. */
long long count_ratios(long long n, long long p, long long q) {
    long long want = (long long)pow((double)n, 2.0 / 3) + 1;
    int size = (int)(want < n ? want : n);
    int* mu = (int*)malloc((size + 1) * sizeof(int));
    char* composite = (char*)calloc(size + 1, 1);
    for (int i = 0; i <= size; i++) mu[i] = 1;
    for (int v = 2; v <= size; v++) {
        if (composite[v]) continue;
        for (int j = v; j <= size; j += v) {
            composite[j] = 1;
            mu[j] = -mu[j];
        }
        for (long long j = (long long)v * v; j <= size; j += (long long)v * v) mu[j] = 0;
    }
    int* small = (int*)calloc(size + 1, sizeof(int));
    for (int i = 1; i <= size; i++) small[i] = small[i - 1] + mu[i];
    int far = (int)(n / size);
    long long* big = (long long*)calloc(far + 1, sizeof(long long));
    for (int j = far; j >= 1; j--) {
        long long x = n / j;
        long long s = (long long)sqrt((double)x);
        while (s * s > x) s--;
        while ((s + 1) * (s + 1) <= x) s++;
        long long value = 1 + s * small[s];
        for (long long v = 1; v <= s; v++) value -= mu[v] * (x / v);
        for (long long i = 2; i <= s; i++) value -= j * i <= far ? big[j * i] : small[x / i];
        big[j] = value;
    }
    long long limit = n / (p + q), total = 0, before = 0;
    for (long long left = 1; left <= limit;) {
        long long m = n / left, right = n / m;
        long long upto = right <= size ? small[right] : big[m];
        total += (upto - before) * pairs(m, p, q);
        before = upto;
        left = right + 1;
    }
    free(mu);
    free(composite);
    free(small);
    free(big);
    return total;
}

int main(void) {
    long long n, p, q;
    if (scanf("%lld %lld %lld", &n, &p, &q) != 3) return 0;
    printf("%lld\n", count_ratios(n, p, q));
    return 0;
}
