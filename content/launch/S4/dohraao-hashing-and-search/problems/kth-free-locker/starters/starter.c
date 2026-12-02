#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long *t = malloc(sizeof(long long) * (size_t)n);   /* the taken locker numbers */
    for (int i = 0; i < n; i++) scanf("%lld", &t[i]);
    /* TODO: prepare what you need from t here */
    while (q--) {
        long long k;
        scanf("%lld", &k);
        long long ans = 0;   /* TODO: the k-th smallest free locker number */
        printf("%lld\n", ans);
    }
    free(t);
    return 0;
}
