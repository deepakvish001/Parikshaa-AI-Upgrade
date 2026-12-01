#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);   /* jar types, each 1, 2 or 3 */
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int swaps = 0;
    /* TODO: the fewest swaps that put all 1s first, then all 2s, then all 3s */
    printf("%d\n", swaps);
    free(a);
    return 0;
}
