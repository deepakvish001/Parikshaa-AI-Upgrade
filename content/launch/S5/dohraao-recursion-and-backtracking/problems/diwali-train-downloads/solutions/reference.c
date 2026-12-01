#include <stdio.h>

int n;
long long cap, need;
long long s[20], f[20];

int count_sets(int i, long long size, long long fun) {
    /* Prune: sizes are positive, so a set that is already too big only gets bigger. */
    if (size > cap) return 0;
    /* Base case: every episode has been decided. */
    if (i == n) return fun >= need ? 1 : 0;
    /* Pick episode i, then skip it. size is long long: sums pass 2^31. */
    return count_sets(i + 1, size + s[i], fun + f[i]) + count_sets(i + 1, size, fun);
}

int main(void) {
    if (scanf("%d %lld %lld", &n, &cap, &need) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &s[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &f[i]);
    printf("%d\n", count_sets(0, 0, 0));
    return 0;
}
