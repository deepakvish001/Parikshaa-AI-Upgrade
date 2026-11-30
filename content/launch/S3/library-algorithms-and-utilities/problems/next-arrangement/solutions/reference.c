#include <stdio.h>
#include <stdlib.h>

/* C has no next_permutation: find the pivot, swap it with the rightmost bigger code, then
   reverse the suffix. Returns 0 (and leaves the row sorted) on the last arrangement. */
static void rev(int *a, int lo, int hi) {
    while (lo < hi) {
        int t = a[lo];
        a[lo++] = a[hi];
        a[hi--] = t;
    }
}

static int next_arrangement(int *a, int n) {
    int i = n - 2;
    while (i >= 0 && a[i] >= a[i + 1]) i--;
    if (i < 0) {
        rev(a, 0, n - 1);
        return 0;
    }
    int j = n - 1;
    while (a[j] <= a[i]) j--;
    int t = a[i];
    a[i] = a[j];
    a[j] = t;
    rev(a, i + 1, n - 1);
    return 1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++)
        if (scanf("%d", &a[i]) != 1) return 0;
    int moved = next_arrangement(a, n);
    char *out = malloc((size_t)n * 8 + 16);
    size_t len = 0;
    for (int k = 0; k < n; k++) len += sprintf(out + len, k ? " %d" : "%d", a[k]);
    len += sprintf(out + len, "\n%s", moved ? "" : "WRAPPED\n");
    fwrite(out, 1, len, stdout);
    free(out);
    free(a);
    return 0;
}
