#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* runs has one number per over. Return the number of good ways. */
long long count_cuts(int n, const int* runs) {
    int* p = (int*)calloc(n + 1, sizeof(int));
    for (int k = 0; k < n; k++) p[k + 1] = p[k] + runs[k];
    long long total = 0;
    int lo = 0, hi = 0;
    for (int i = 1; i < n - 1; i++) {
        if (lo < i + 1) lo = i + 1;
        while (lo < n && p[lo] < 2 * p[i]) lo++;
        if (hi < lo) hi = lo;
        while (hi < n && 2 * p[hi] <= p[n] + p[i]) hi++;
        total += hi - lo;
    }
    free(p);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* runs = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &runs[i]);
    printf("%lld\n", count_cuts(n, runs));
    free(runs);
    return 0;
}
