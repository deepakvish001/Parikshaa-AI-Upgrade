#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    /* TODO: prepare what you need from the codes here */
    while (q--) {
        int l, r;
        scanf("%d %d", &l, &r);
        long long even = 0, odd = 0;   /* TODO: count the stretches inside l..r */
        printf("%lld %lld\n", even, odd);
    }
    free(a);
    return 0;
}
