#include <stdio.h>
#include <stdlib.h>

int **make_table(int n) {
    int **table = malloc((size_t)n * sizeof *table);
    for (int i = 0; i < n; i++) table[i] = calloc((size_t)i + 1, sizeof **table);
    return table;
}

int *slot(int **table, int a, int b) {
    return a >= b ? &table[a][b] : &table[b][a];
}

int team_total(int **table, int n, int a) {
    int sum = 0;
    for (int j = 0; j <= a; j++) sum += table[a][j];
    for (int i = a + 1; i + 1 < n; i++) sum += table[i][a];
    return sum;
}

void free_table(int **table, int n) {
    for (int i = 0; i < n; i++) free(table[i]);
    free(table);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int **table = make_table(n);
    while (q--) {
        int kind, a, b, v;
        if (scanf("%d %d", &kind, &a) != 2) return 0;
        if (kind == 1) {
            if (scanf("%d %d", &b, &v) != 2) return 0;
            *slot(table, a, b) += v;
        } else if (kind == 2) {
            if (scanf("%d", &b) != 1) return 0;
            printf("%d\n", *slot(table, a, b));
        } else if (kind == 3) {
            printf("%d\n", team_total(table, n, a));
        } else {
            free(table[a]);
            table[a] = calloc((size_t)a + 1, sizeof **table);
        }
    }
    for (int i = 0; i < n; i++) printf("%d%c", team_total(table, n, i), i + 1 < n ? ' ' : '\n');
    free_table(table, n);
    return 0;
}
