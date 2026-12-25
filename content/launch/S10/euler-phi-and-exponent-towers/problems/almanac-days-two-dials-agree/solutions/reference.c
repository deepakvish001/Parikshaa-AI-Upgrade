#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long agreeing_days(long long a, int m, int c, long long last) {
    int* seen = (int*)calloc(m, sizeof(int));
    int* powers = (int*)calloc(m + 2, sizeof(int));
    int size = 1;
    long long v = a % m;
    while (seen[v] == 0) {
        seen[v] = size;
        powers[size++] = (int)v;
        v = v * a % m;
    }
    long long start = seen[v];
    long long period = size - start;
    long long total = 0;
    for (long long n = 1; n < start && n <= last; n++)
        if (powers[n] == (n + c) % m) total++;
    long long g = period, other = m;
    while (other) {
        long long t = g % other;
        g = other;
        other = t;
    }
    long long step = m / g;
    long long x0 = 1, x1 = 0, r0 = period / g % step, r1 = step;
    while (r1) {
        long long t = r0 / r1;
        long long r = r0 - t * r1;
        r0 = r1;
        r1 = r;
        long long x = x0 - t * x1;
        x0 = x1;
        x1 = x;
    }
    long long inverse = ((x0 % step) + step) % step;
    for (long long first = start; first < size; first++) {
        long long need = ((powers[first] - c - first) % m + m) % m;
        if (first > last || need % g != 0) continue;
        long long k = need / g * inverse % step;
        long long top = (last - first) / period;
        if (k <= top) total += (top - k) / step + 1;
    }
    free(seen);
    free(powers);
    return total;
}

int main(void) {
    long long a, last;
    int m, c;
    if (scanf("%lld %d %d %lld", &a, &m, &c, &last) != 4) return 0;
    printf("%lld\n", agreeing_days(a, m, c, last));
    return 0;
}
