#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of stretches with smallest lo and largest hi. */
long long count_stretches(const int* a, int n, int lo, int hi) {
    int bad = -1, at_lo = -1, at_hi = -1;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] < lo || a[i] > hi) bad = i;
        if (a[i] == lo) at_lo = i;
        if (a[i] == hi) at_hi = i;
        int first = at_lo < at_hi ? at_lo : at_hi;
        if (first > bad) total += first - bad;
    }
    return total;
}

int main(void) {
    int n, lo, hi;
    if (scanf("%d %d %d", &n, &lo, &hi) != 3) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", count_stretches(a, n, lo, hi));
    free(a);
    return 0;
}
