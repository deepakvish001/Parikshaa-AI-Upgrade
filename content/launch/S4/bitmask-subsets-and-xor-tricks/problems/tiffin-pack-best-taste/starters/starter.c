#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long w[20], t[20];   /* dish i is bit i of a mask */
    for (int i = 0; i < n; i++) scanf("%lld %lld", &w[i], &t[i]);
    /* TODO: prepare what you need from all 2^n packs here */
    while (q--) {
        long long cap;
        scanf("%lld", &cap);
        long long ans = 0;   /* TODO: the best taste of a pack with weight <= cap */
        printf("%lld\n", ans);
    }
    return 0;
}
