#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int compare(const void* x, const void* y) {
    int a = *(const int*)x;
    int b = *(const int*)y;
    return (a > b) - (a < b);
}

long long narrowest_gap(int n, const int* a) {
    if (n <= 4) return 0;
    int* b = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) b[i] = a[i];
    qsort(b, n, sizeof(int), compare);
    long long best = (long long)b[n - 1] - b[0];
    for (int low = 0; low < 4; low++) {
        long long gap = (long long)b[n - 4 + low] - b[low];
        if (gap < best) best = gap;
    }
    free(b);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", narrowest_gap(n, a));
    free(a);
    return 0;
}
