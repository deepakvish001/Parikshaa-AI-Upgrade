#include <stdio.h>
#include <stdlib.h>

static int t[200000];

static int cmp_int(const void *x, const void *y) {
    int a = *(const int *)x, b = *(const int *)y;
    return (a > b) - (a < b);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &t[i]);
    qsort(t, n, sizeof(int), cmp_int);
    /* After sorting, a missing number can only sit between 2 neighbours a < b: it is a + 1 .. b - 1. */
    int printed = 0;
    for (int i = 1; i < n; i++) {
        for (int x = t[i - 1] + 1; x < t[i]; x++) {
            if (printed > 0) putchar(' ');
            printf("%d", x);
            printed++;
        }
    }
    if (printed == 0) printf("NONE");
    putchar('\n');
    return 0;
}
