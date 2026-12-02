#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int best = 0;   /* TODO: the smallest a[i] ^ a[j] over all pairs i < j */
    printf("%d\n", best);
    free(a);
    return 0;
}
