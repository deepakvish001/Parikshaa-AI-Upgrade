#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m, t;
    if (scanf("%d %d %d", &n, &m, &t) != 3) return 0;
    static char row[400];
    int *g = malloc(sizeof(int) * (size_t)n * (size_t)m);   /* g[i * m + j] */
    for (int i = 0; i < n; i++) {
        scanf("%s", row);
        for (int j = 0; j < m; j++) g[i * m + j] = row[j] - '0';
    }
    /* TODO: run t nights, updating g in place */
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) putchar('0' + g[i * m + j]);
        putchar('\n');
    }
    free(g);
    return 0;
}
