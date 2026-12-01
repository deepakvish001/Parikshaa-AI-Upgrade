#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long *h = malloc(sizeof(long long) * (size_t)n);   /* hunger levels */
    long long *s = malloc(sizeof(long long) * (size_t)m);   /* laddoo sizes */
    for (int i = 0; i < n; i++) scanf("%lld", &h[i]);
    for (int j = 0; j < m; j++) scanf("%lld", &s[j]);
    int fed = 0;
    /* TODO: the largest number of children who can be fed */
    printf("%d\n", fed);
    free(h);
    free(s);
    return 0;
}
