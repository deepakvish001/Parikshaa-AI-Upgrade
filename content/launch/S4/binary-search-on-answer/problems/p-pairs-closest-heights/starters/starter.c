#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, p;
    if (scanf("%d %d", &n, &p) != 2) return 0;
    int *h = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    /* TODO: the smallest possible largest altitude gap over p disjoint pairs */
    printf("-1\n");
    free(h);
    return 0;
}
