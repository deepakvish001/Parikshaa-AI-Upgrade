#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int *t = malloc(sizeof(int) * (size_t)n);   /* t[0..n-1], the readings minute by minute */
    for (int i = 0; i < n; i++) scanf("%d", &t[i]);
    int best = 0;
    /* TODO: the longest stretch of minutes whose highest minus lowest reading is at most k */
    printf("%d\n", best);
    free(t);
    return 0;
}
