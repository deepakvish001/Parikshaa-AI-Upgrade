#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int *rating = malloc(sizeof(int) * (size_t)(n + 1));   /* rating[1..n] */
    for (int i = 1; i <= n; i++) scanf("%d", &rating[i]);
    /* TODO: prepare what you need from rating here */
    while (q--) {
        int t;
        scanf("%d", &t);
        int ans = 0;   /* TODO: the first contest after which the rating never drops below t, or -1 */
        printf("%d\n", ans);
    }
    free(rating);
    return 0;
}
