#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    int *a = malloc(sizeof(int) * 200001);
    while (t-- > 0) {
        int n, k;
        scanf("%d %d", &n, &k);
        for (int i = 0; i < n; i++) scanf("%d", &a[i]);
        int best = 0;   /* TODO: the shortest stretch with OR >= k, or -1 */
        printf("%d\n", best);
    }
    free(a);
    return 0;
}
