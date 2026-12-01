#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int *s = malloc(sizeof(int) * (size_t)n), *d = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d %d", &s[i], &d[i]);   /* booking i + 1: minutes s[i] .. s[i] + d[i] - 1 */
    while (q--) {
        int t;
        scanf("%d", &t);
        int ans = 0;   /* TODO: the number of the booking that holds minute t, or 0 */
        printf("%d\n", ans);
    }
    free(s);
    free(d);
    return 0;
}
