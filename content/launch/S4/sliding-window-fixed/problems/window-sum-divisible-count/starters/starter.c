#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, k;
    long long m, r;
    if (scanf("%d %d %lld %lld", &n, &k, &m, &r) != 4) return 0;
    long long *p = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &p[i]);
    int count = 0;
    /* TODO: count the windows of k days in a row whose total leaves remainder r when divided by m */
    printf("%d\n", count);
    free(p);
    return 0;
}
