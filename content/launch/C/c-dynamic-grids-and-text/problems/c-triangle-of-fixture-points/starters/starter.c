#include <stdio.h>
#include <stdlib.h>

// Write the four functions.
int **make_table(int n) { return NULL; }
int *slot(int **table, int a, int b) { return NULL; }
int team_total(int **table, int n, int a) { return 0; }
void free_table(int **table, int n) {}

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
