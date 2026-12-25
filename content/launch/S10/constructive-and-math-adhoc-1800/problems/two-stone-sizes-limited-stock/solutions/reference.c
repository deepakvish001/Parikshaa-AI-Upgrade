#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long mod(long long x, long long m) { return (x % m + m) % m; }

static long long floor_div(long long x, long long m) { return (x - mod(x, m)) / m; }

static long long inverse(long long x, long long m) {
    long long old = x % m, cur = m, u = 1, v = 0;
    while (cur) {
        long long q = old / cur, t = old - q * cur;
        old = cur;
        cur = t;
        t = u - q * v;
        u = v;
        v = t;
    }
    return mod(u, m);
}

void stones_needed(long long a, long long b, long long p, long long s, const long long* loads, int n, long long* out) {
    long long g = a, h = b;
    while (h) {
        long long t = g % h;
        g = h;
        h = t;
    }
    long long step = b / g, inv = inverse(a / g, step);
    for (int i = 0; i < n; i++) {
        long long w = loads[i], best = -1;
        if (w % g == 0) {
            long long x0 = (w / g) % step * inv % step;
            long long left = -floor_div(b * s - w, a);
            long long right = floor_div(w + b * s, a);
            if (left < -p) left = -p;
            if (right > p) right = p;
            long long first = left + mod(x0 - left, step);
            long long last = right - mod(right - x0, step);
            if (first <= last) {
                long long near0 = -mod(-x0, step), near1 = w / a - mod(w / a - x0, step);
                long long spots[6] = {first, last, near0, near0 + step, near1, near1 + step};
                for (int j = 0; j < 6; j++) {
                    long long x = spots[j];
                    if (x < first) x = first;
                    if (x > last) x = last;
                    long long stones = llabs(x) + llabs((w - a * x) / b);
                    if (best < 0 || stones < best) best = stones;
                }
            }
        }
        out[i] = best;
    }
}

int main(void) {
    int n;
    long long a, b, p, s;
    if (scanf("%d %lld %lld %lld %lld", &n, &a, &b, &p, &s) != 5) return 0;
    long long* loads = (long long*)malloc(n * sizeof(long long));
    long long* out = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &loads[i]);
    stones_needed(a, b, p, s, loads, n, out);
    for (int i = 0; i < n; i++) printf("%lld ", out[i]);
    printf("\n");
    free(loads);
    free(out);
    return 0;
}
