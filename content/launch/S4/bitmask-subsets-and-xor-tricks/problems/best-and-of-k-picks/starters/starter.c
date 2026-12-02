#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int ans = 0;
    /* TODO: the largest AND of k packet codes */
    printf("%d\n", ans);
    free(a);
    return 0;
}
