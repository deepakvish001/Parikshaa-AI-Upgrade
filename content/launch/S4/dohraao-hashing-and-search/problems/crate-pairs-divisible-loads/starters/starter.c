#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *w = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &w[i]);
    long long pairs = 0;
    /* TODO: the largest number of pairs whose total load is a multiple of k */
    printf("%lld\n", pairs);
    free(w);
    return 0;
}
