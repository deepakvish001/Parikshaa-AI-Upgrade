#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int *d = malloc(sizeof(int) * (size_t)n);   /* the change days, strictly increasing */
    int *r = malloc(sizeof(int) * (size_t)n);   /* the rate that starts on each change day */
    for (int i = 0; i < n; i++) scanf("%d %d", &d[i], &r[i]);
    while (q--) {
        int t;
        scanf("%d", &t);
        int ans = 0;   /* TODO: the rate in force on day t, or -1 */
        printf("%d\n", ans);
    }
    free(d);
    free(r);
    return 0;
}
