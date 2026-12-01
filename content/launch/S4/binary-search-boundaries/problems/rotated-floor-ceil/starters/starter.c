#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);   /* the weights in the order of the stand */
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    /* TODO: prepare what you need from a here */
    while (q--) {
        long long x;
        scanf("%lld", &x);
        long long fl = 0, ce = 0;   /* TODO: the heaviest weight <= x and the lightest weight >= x, or -1 */
        printf("%lld %lld\n", fl, ce);
    }
    free(a);
    return 0;
}
