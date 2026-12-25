#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int common(int a, int b) {
    while (b != 0) {
        int t = a % b;
        a = b;
        b = t;
    }
    return a;
}

long long count_camps(int A, int B) {
    int top = A < B ? A : B;
    int* mu = (int*)malloc((top + 1) * sizeof(int));
    char* done = (char*)calloc(top + 1, 1);
    for (int x = 0; x <= top; x++) mu[x] = 1;
    for (int p = 2; p <= top; p++) {
        if (done[p]) continue;
        for (int x = p; x <= top; x += p) {
            done[x] = 1;
            mu[x] = -mu[x];
        }
        for (long long x = (long long)p * p; x <= top; x += (long long)p * p) mu[x] = 0;
    }
    long long total = 0;
    for (int g = 1; g <= top && g * g <= A + B; g++) {
        for (int d = 1; d <= top / g; d++) {
            if (mu[d] == 0) continue;
            long long u = A / g / d, v = B / g / d, step = g / common(g, d);
            long long rest = u % step, over = v % step;
            long long pairs = u / step * v + rest * (v / step);
            if (rest + over >= step) pairs += rest + over - step + 1;
            total += mu[d] * pairs;
        }
    }
    free(mu);
    free(done);
    return total;
}

int main(void) {
    int A, B;
    if (scanf("%d %d", &A, &B) != 2) return 0;
    printf("%lld\n", count_camps(A, B));
    return 0;
}
