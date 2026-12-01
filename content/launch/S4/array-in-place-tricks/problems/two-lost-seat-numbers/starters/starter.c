#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int m = n - 2;   /* seats on the chart */
    int *b = malloc(sizeof(int) * (size_t)(m > 0 ? m : 1));
    for (int i = 0; i < m; i++) scanf("%d", &b[i]);
    int p = 0, q = 0;   /* TODO: the 2 lost seats, p < q */
    printf("%d %d\n", p, q);
    free(b);
    return 0;
}
