#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int m, q;
    if (scanf("%d %d", &m, &q) != 2) return 0;
    long long *c = malloc(sizeof(long long) * (size_t)m);
    for (int i = 0; i < m; i++) scanf("%lld", &c[i]);
    for (int j = 0; j < q; j++) {
        long long g;
        scanf("%lld", &g);
        /* TODO: the largest whole number of hours T that g torches can burn together */
        printf("0\n");
    }
    free(c);
    return 0;
}
