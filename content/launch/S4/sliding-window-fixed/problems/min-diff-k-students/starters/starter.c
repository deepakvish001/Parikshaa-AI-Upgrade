#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int *h = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    int best = 0;   /* TODO: the smallest (tallest - shortest) over all teams of k students */
    printf("%d\n", best);
    free(h);
    return 0;
}
