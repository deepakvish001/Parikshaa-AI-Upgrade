#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the minute by which every hungry enclosure has food, or -1. */
long long last_fed(long long n, long long k, const int* hungry, int m) {
    long long a = k % n, b = n, u = 1, v = 0;
    while (b) {
        long long q = a / b;
        long long r = a - q * b;
        a = b;
        b = r;
        long long w = u - q * v;
        u = v;
        v = w;
    }
    long long g = a;
    long long size = n / g;
    long long inverse = (u % size + size) % size;
    long long best = 0;
    for (int i = 0; i < m; i++) {
        if (hungry[i] % g) return -1;
        long long t = hungry[i] / g * inverse % size;
        if (t > best) best = t;
    }
    return best;
}

int main(void) {
    long long n, k;
    int m;
    if (scanf("%lld %lld %d", &n, &k, &m) != 3) return 0;
    int* hungry = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d", &hungry[i]);
    printf("%lld\n", last_fed(n, k, hungry, m));
    free(hungry);
    return 0;
}
