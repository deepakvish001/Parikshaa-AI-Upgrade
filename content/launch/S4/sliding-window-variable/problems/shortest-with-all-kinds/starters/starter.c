#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    /* TODO: find the shortest block of stalls l..r (1-based) that sells every sweet of the row,
       the leftmost one on a tie */
    int l = 0, r = 0;
    printf("%d %d\n", l, r);
    free(a);
    return 0;
}
