#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long *h = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &h[i]);
    /* TODO: prepare what you need from h here */
    while (q--) {
        long long x;
        scanf("%lld", &x);
        int first = -1, second = -1;   /* TODO: the boards (1-based) that show x, or -1 */
        if (first == -1 && second == -1) printf("-1\n");
        else if (first == -1) printf("%d\n", second);
        else if (second == -1) printf("%d\n", first);
        else printf("%d %d\n", first, second);
    }
    free(h);
    return 0;
}
