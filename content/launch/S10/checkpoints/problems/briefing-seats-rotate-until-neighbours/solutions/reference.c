#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int loop_of(const int* p, int start, int* seats) {
    int size = 0, x = start;
    do {
        seats[size++] = x;
        x = p[x];
    } while (x != start);
    return size;
}
static long long inverse_of(long long a, long long m) {
    long long r0 = m, r1 = a % m, s0 = 0, s1 = 1;
    while (r1) {
        long long q = r0 / r1;
        long long r = r0 - q * r1; r0 = r1; r1 = r;
        long long s = s0 - q * s1; s0 = s1; s1 = s;
    }
    return (s0 % m + m) % m;
}
/* p[i] for i = 1..n is the seat after seat i. Returns the whistles or -1. */
long long first_whistle(int n, const int* p, int a, int b) {
    static int first[100005], second[100005], where[100005];
    int size1 = loop_of(p, a, first);
    for (int gap = 0; gap < size1; gap++) {
        if (first[gap] != b) continue;
        for (int t = 0; t < size1; t++)
            if (abs(first[t] - first[(t + gap) % size1]) == 1) return t;
        return -1;
    }
    int size2 = loop_of(p, b, second);
    for (int i = 0; i <= n + 1; i++) where[i] = -1;
    for (int i = 0; i < size2; i++) where[second[i]] = i;
    long long g = size1, rest = size2;
    while (rest) {
        long long r = g % rest;
        g = rest;
        rest = r;
    }
    long long mod = size2 / g;
    long long inverse = inverse_of(size1 / g, mod);
    long long best = -1;
    for (int u = 0; u < size1; u++) {
        for (int y = first[u] - 1; y <= first[u] + 1; y += 2) {
            if (where[y] >= 0) {
                long long diff = where[y] - u;
                if (diff % g == 0) {
                    long long k = ((diff / g % mod + mod) % mod) * inverse % mod;
                    long long t = u + size1 * k;
                    if (best < 0 || t < best) best = t;
                }
            }
        }
    }
    return best;
}

int main(void) {
    int n, a, b;
    static int p[100005];
    if (scanf("%d %d %d", &n, &a, &b) != 3) return 0;
    for (int i = 1; i <= n; i++) scanf("%d", &p[i]);
    printf("%lld\n", first_whistle(n, p, a, b));
    return 0;
}
