#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int g;
    long long k;
    if (scanf("%d %lld", &g, &k) != 2) return 0;
    long long *v = malloc(sizeof(long long) * (size_t)g), *c = malloc(sizeof(long long) * (size_t)g);
    for (int t = 0; t < g; t++) scanf("%lld %lld", &v[t], &c[t]);   /* reading, count */
    long long best = 0;
    /* TODO: remove exactly k readings so that the largest minus the smallest kept reading is as small as possible */
    printf("%lld\n", best);
    free(v);
    free(c);
    return 0;
}
