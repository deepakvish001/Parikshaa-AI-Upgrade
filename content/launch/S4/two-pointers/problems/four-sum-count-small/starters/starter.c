#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long t;
    if (scanf("%d %lld", &n, &t) != 2) return 0;
    long long *w = malloc(sizeof(long long) * (size_t)(n + 1));   /* w[0..n-1] */
    for (int i = 0; i < n; i++) scanf("%lld", &w[i]);
    long long total = 0;
    /* TODO: count the sets of 4 different packets i < j < k < l with total weight exactly t */
    printf("%lld\n", total);
    free(w);
    return 0;
}
