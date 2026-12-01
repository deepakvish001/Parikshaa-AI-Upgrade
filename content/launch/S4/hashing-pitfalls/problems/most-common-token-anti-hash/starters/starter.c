#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long best = 0;
    int best_c = 0;
    /* TODO: find the most read tag (the smallest one on a tie) and its count */
    printf("%lld %d\n", best, best_c);
    free(a);
    return 0;
}
