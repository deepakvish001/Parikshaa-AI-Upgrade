#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);   /* a[0..n-1], non-increasing */
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    while (q--) {
        int k;
        scanf("%d", &k);
        int cut = 0, tied = 0;   /* TODO: the cutoff for k seats and how many share it */
        printf("%d %d\n", cut, tied);
    }
    free(a);
    return 0;
}
