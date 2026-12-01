#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *p = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    long long best = 0;
    /* TODO: find the largest total of a block in which no value repeats */
    printf("%lld\n", best);
    free(p);
    return 0;
}
