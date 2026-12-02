#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *l = malloc(sizeof(long long) * (size_t)n), *r = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld %lld", &l[i], &r[i]);
    int g = 0;      /* TODO: how many slots Raju's shortest-first rule books */
    int best = 0;   /* TODO: the most slots any plan can book */
    printf("%d %d\n%s\n", g, best, g == best ? "YES" : "NO");
    free(l);
    free(r);
    return 0;
}
