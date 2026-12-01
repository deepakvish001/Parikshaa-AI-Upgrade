#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long S;
    if (scanf("%d %lld", &n, &S) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    int best = -1;
    /* TODO: find the length of the longest block with total exactly S (or keep -1) */
    printf("%d\n", best);
    free(a);
    return 0;
}
