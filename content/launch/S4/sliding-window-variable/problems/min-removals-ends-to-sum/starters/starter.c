#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long x;
    if (scanf("%d %lld", &n, &x) != 2) return 0;
    long long *w = malloc(sizeof(long long) * (size_t)n);   /* w[0..n-1], front to back */
    for (int i = 0; i < n; i++) scanf("%lld", &w[i]);
    int ans = 0;
    /* TODO: the fewest end wagons that hold exactly x tonnes, or -1 */
    printf("%d\n", ans);
    free(w);
    return 0;
}
