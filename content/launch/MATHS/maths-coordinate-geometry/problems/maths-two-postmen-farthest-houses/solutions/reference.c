#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* house i is (x[i], y[i]) of postman p[i]. Returns the distance or -1. */
long long farthest_houses(int n, const long long* x, const long long* y, const int* p) {
    const long long low = -1000000000000000000LL;
    long long first[4] = {low, low, low, low}, second[4] = {low, low, low, low};
    int owner[4] = {0, 0, 0, 0};
    for (int i = 0; i < n; i++) {
        long long values[4] = {x[i] + y[i], -x[i] - y[i], x[i] - y[i], -x[i] + y[i]};
        for (int d = 0; d < 4; d++) {
            long long value = values[d];
            if (value > first[d]) {
                if (owner[d] != p[i]) second[d] = first[d];
                first[d] = value;
                owner[d] = p[i];
            } else if (owner[d] != p[i] && value > second[d]) {
                second[d] = value;
            }
        }
    }
    long long best = -1;
    for (int d = 0; d < 4; d += 2) {
        int e = d + 1;
        if (owner[d] != owner[e]) {
            if (first[d] + first[e] > best) best = first[d] + first[e];
        } else {
            if (first[d] + second[e] > best) best = first[d] + second[e];
            if (second[d] + first[e] > best) best = second[d] + first[e];
        }
    }
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* x = (long long*)malloc(sizeof(long long) * n);
    long long* y = (long long*)malloc(sizeof(long long) * n);
    int* p = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%lld %lld %d", &x[i], &y[i], &p[i]);
    printf("%lld\n", farthest_houses(n, x, y, p));
    free(x);
    free(y);
    free(p);
    return 0;
}
