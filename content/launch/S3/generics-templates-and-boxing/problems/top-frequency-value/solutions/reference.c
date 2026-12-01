#include <stdio.h>
#include <stdlib.h>

/* Compares 2 ints without subtracting, so nothing overflows. */
static int cmp(const void *x, const void *y) {
    int a = *(const int *)x, b = *(const int *)y;
    return (a > b) - (a < b);
}

static int a[100000];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++)
        if (scanf("%d", &a[i]) != 1) return 0;
    qsort(a, n, sizeof(int), cmp);
    int best = a[0], bestCount = 0;
    int i = 0;
    while (i < n) {
        int j = i;
        while (j < n && a[j] == a[i]) j++;
        if (j - i > bestCount) {
            best = a[i];
            bestCount = j - i;
        }
        i = j;
    }
    printf("%d %d\n", best, bestCount);
    return 0;
}
