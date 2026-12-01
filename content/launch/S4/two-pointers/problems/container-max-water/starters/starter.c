#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *h = malloc(sizeof(long long) * (size_t)n);   /* h[0..n-1]: pole 1 is h[0] */
    for (int i = 0; i < n; i++) scanf("%lld", &h[i]);
    long long best = 0;
    /* TODO: find the largest (r - l) * min(h[l], h[r]) over all pairs l < r */
    printf("%lld\n", best);
    free(h);
    return 0;
}
