#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long *f = malloc(sizeof(long long) * (size_t)(n + 1));   /* f[i] = fare from stop i to stop i + 1 */
    for (int i = 1; i < n; i++) scanf("%lld", &f[i]);
    /* TODO: prepare what you need from f here */
    while (q--) {
        int l;
        long long b;
        scanf("%d %lld", &l, &b);
        int r = 0;   /* TODO: the farthest stop r >= l whose fare from l is at most b */
        printf("%d\n", r);
    }
    free(f);
    return 0;
}
