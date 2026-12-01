#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *t = malloc(sizeof(long long) * (size_t)n);
    long long *w = malloc(sizeof(long long) * (size_t)n);
    int *order = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) {
        scanf("%lld %lld", &t[i], &w[i]);
        order[i] = i;
    }
    long long total = 0;
    /* TODO: choose the order with the least total waiting and add up the total */
    printf("%lld\n", total);
    for (int k = 0; k < n; k++) printf("%d%c", order[k] + 1, k + 1 < n ? ' ' : '\n');
    free(order);
    free(t);
    free(w);
    return 0;
}
