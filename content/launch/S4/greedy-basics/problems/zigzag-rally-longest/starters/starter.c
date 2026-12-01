#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *h = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    int count = 0;
    /* TODO: the most checkpoints whose steps go up and down in turn */
    printf("%d\n", count);
    free(h);
    return 0;
}
