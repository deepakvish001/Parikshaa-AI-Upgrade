#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *p = malloc(sizeof(int) * (size_t)n);   /* p[i]: token of the passenger at position i + 1 */
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    int swaps = 0;
    /* TODO: the fewest swaps that put every passenger in token order */
    printf("%d\n", swaps);
    free(p);
    return 0;
}
