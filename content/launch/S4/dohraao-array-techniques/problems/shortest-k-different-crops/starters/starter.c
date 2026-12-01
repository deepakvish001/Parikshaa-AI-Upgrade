#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);   /* a[0..n-1], the crop of each field */
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int best = 0;
    /* TODO: the length of the shortest stretch of fields with at least k different crops, or -1 */
    printf("%d\n", best);
    free(a);
    return 0;
}
