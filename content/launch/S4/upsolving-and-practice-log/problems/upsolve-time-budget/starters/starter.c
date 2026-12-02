#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long *t = malloc(sizeof(long long) * (size_t)n);   /* seconds each problem needs */
    for (int i = 0; i < n; i++) scanf("%lld", &t[i]);
    /* TODO: prepare what you need from t here */
    while (q--) {
        long long b;
        scanf("%lld", &b);
        long long cnt = 0, total = 0;   /* TODO: the most problems that fit in b seconds, and their time */
        printf("%lld %lld\n", cnt, total);
    }
    free(t);
    return 0;
}
