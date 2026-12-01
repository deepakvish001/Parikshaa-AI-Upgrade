#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);   /* today's sheet, turned at 1 point */
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    while (q--) {
        long long x;
        scanf("%lld", &x);
        int ans = 0;   /* TODO: the 1-based position of x on the sheet, or -1 */
        printf("%d\n", ans);
    }
    free(a);
    return 0;
}
