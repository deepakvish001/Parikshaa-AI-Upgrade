#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int *cap = malloc(sizeof(int) * (size_t)n), *rent = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d %d", &cap[i], &rent[i]);
    /* TODO: prepare what you need from the halls here */
    while (q--) {
        int g;
        scanf("%d", &g);
        int ans = 0;   /* TODO: the smallest rent among the halls with capacity >= g, or -1 */
        printf("%d\n", ans);
    }
    free(cap);
    free(rent);
    return 0;
}
