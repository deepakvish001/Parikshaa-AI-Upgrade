#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the smallest total cost and writes the smallest L with that cost. */
long long best_length(int n, const int* a, long long c, int* length) {
    int top = 0;
    for (int i = 0; i < n; i++) if (a[i] > top) top = a[i];
    long long* longer = (long long*)calloc(top, sizeof(long long));
    long long total = 0;
    for (int i = 0; i < n; i++) {
        longer[a[i] - 1]++;
        total += a[i];
    }
    for (int v = top - 2; v >= 0; v--) longer[v] += longer[v + 1];
    long long best = -1;
    for (int L = 1; L <= top; L++) {
        long long pieces = 0;
        for (int v = 0; v < top; v += L) pieces += longer[v];
        long long cost = (L + c) * pieces - total;
        if (best < 0 || cost < best) {
            best = cost;
            *length = L;
        }
    }
    free(longer);
    return best;
}

int main(void) {
    int n;
    long long c;
    if (scanf("%d %lld", &n, &c) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int length;
    long long cost = best_length(n, a, c, &length);
    printf("%lld %d\n", cost, length);
    free(a);
    return 0;
}
