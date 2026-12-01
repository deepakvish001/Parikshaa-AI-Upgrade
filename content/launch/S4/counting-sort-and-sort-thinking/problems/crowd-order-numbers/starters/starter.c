#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);   /* the item codes on the slips */
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    /* TODO: every code, most frequent first, ties by the smaller code, each as often as it appears */
    printf("\n");
    free(a);
    return 0;
}
