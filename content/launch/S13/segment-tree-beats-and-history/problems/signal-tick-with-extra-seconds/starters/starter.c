#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* orders[i] is {1, l, r, x}, {2, p, c, 0} or {3, l, r, d}. Writes the answers to out, returns how many. */
int common_ticks(int n, const int* cycle, int q, int (*orders)[4], int* out) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n, k, q;
    if (scanf("%d %d %d", &n, &k, &q) != 3) return 0;
    int* cycle = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < k; i++) scanf("%d", &cycle[i]);
    for (int i = k; i < n; i++) cycle[i] = cycle[i - k];
    int (*orders)[4] = calloc(q, sizeof(*orders));
    for (int i = 0; i < q; i++) {
        scanf("%d %d %d", &orders[i][0], &orders[i][1], &orders[i][2]);
        if (orders[i][0] != 2) scanf("%d", &orders[i][3]);
    }
    int* out = (int*)malloc(q * sizeof(int));
    int asked = common_ticks(n, cycle, q, orders, out);
    for (int i = 0; i < asked; i++) printf("%d\n", out[i]);
    free(cycle);
    free(orders);
    free(out);
    return 0;
}
