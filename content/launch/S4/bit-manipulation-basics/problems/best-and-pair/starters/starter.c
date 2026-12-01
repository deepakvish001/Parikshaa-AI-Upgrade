#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int best = 0;         /* TODO: the largest a[i] & a[j] over pairs i < j */
    long long pairs = 0;  /* TODO: how many pairs reach it */
    printf("%d %lld\n", best, pairs);
    free(a);
    return 0;
}
