#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    long long *a = malloc(sizeof(long long) * 200000);
    while (t--) {
        int n;
        long long L, R;
        scanf("%d %lld %lld", &n, &L, &R);
        for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
        long long ans = 0;   /* TODO: count the pairs i < j with L <= a[i] + a[j] <= R */
        printf("%lld\n", ans);
    }
    free(a);
    return 0;
}
