#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long d; int side; int p; } Locker;
static int farther_first(const void* a, const void* b) {
    long long u = ((const Locker*)a)->d, v = ((const Locker*)b)->d;
    return u < v ? 1 : (u > v ? -1 : 0);
}

long long expected_walk(int n, long long s, const long long* x, const int* p) {
    const long long M = 998244353LL;
    long long inv = 1, base = 100, e = M - 2;
    while (e) {
        if (e & 1) inv = inv * base % M;
        base = base * base % M;
        e >>= 1;
    }
    Locker* far = (Locker*)malloc(n * sizeof(Locker));
    for (int i = 0; i < n; i++) {
        far[i].d = llabs(x[i] - s);
        far[i].side = x[i] > s;
        far[i].p = p[i];
    }
    qsort(far, n, sizeof(Locker), farther_first);
    long long none[2] = {1, 1}, total = 0;
    for (int i = 0; i < n; i++) {
        int side = far[i].side;
        none[side] = none[side] * (100 - far[i].p) % M * inv % M;
        long long below = i + 1 < n ? far[i + 1].d : 0;
        long long left = (1 - none[0] + M) % M;
        long long right = (1 - none[1] + M) % M;
        long long sum = (left + right + left * right) % M;
        total = (total + (far[i].d - below) % M * sum) % M;
    }
    free(far);
    return total;
}

int main(void) {
    int n;
    long long s;
    if (scanf("%d %lld", &n, &s) != 2) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    int* p = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%lld %d", &x[i], &p[i]);
    printf("%lld\n", expected_walk(n, s, x, p));
    free(x);
    free(p);
    return 0;
}
