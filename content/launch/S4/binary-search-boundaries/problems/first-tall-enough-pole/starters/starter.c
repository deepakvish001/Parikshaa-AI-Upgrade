#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);   /* pole heights in road order */
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    /* TODO: prepare what you need from a here */
    while (q--) {
        int h;
        scanf("%d", &h);
        int ans = 0;   /* TODO: the number of the first pole with height >= h, or -1 */
        printf("%d\n", ans);
    }
    free(a);
    return 0;
}
