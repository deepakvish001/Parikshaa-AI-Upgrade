#include <stdio.h>
#include <stdlib.h>

int solve(int n, int *a) {
    /* TODO: a holds the n shelf labels. Return the smallest positive integer that is not a label. */
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", solve(n, a));
    free(a);
    return 0;
}
