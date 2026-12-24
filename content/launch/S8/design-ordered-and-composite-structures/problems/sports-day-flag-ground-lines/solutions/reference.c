#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int n;
    char* flags;
    int* cnt[3];
    int full[3];
} Ground;

Ground* ground_new(int n) {
    Ground* g = (Ground*)calloc(1, sizeof(Ground));
    g->n = n;
    g->flags = (char*)calloc((size_t)n * n, 1);
    g->cnt[1] = (int*)calloc(2 * n + 2, sizeof(int));
    g->cnt[2] = (int*)calloc(2 * n + 2, sizeof(int));
    return g;
}

static void change(Ground* g, int row, int col, int team, int delta) {
    int n = g->n;
    int lines[4] = {row - 1, n + col - 1, row == col ? 2 * n : -1, row + col == n + 1 ? 2 * n + 1 : -1};
    for (int i = 0; i < 4; i++) {
        if (lines[i] < 0) continue;
        int old = g->cnt[team][lines[i]];
        g->full[team] += (old + delta == n) - (old == n);
        g->cnt[team][lines[i]] = old + delta;
    }
}

int place(Ground* g, int row, int col, int team) {
    size_t at = (size_t)(row - 1) * g->n + col - 1;
    int old = g->flags[at];
    if (old != team) {
        if (old) change(g, row, col, old, -1);
        g->flags[at] = (char)team;
        change(g, row, col, team, 1);
    }
    return g->full[team];
}

int lift(Ground* g, int row, int col) {
    size_t at = (size_t)(row - 1) * g->n + col - 1;
    int old = g->flags[at];
    if (!old) return 0;
    int before = g->full[old];
    g->flags[at] = 0;
    change(g, row, col, old, -1);
    return before - g->full[old];
}

int main(void) {
    int n, q, row, col, team;
    char op;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    Ground* g = ground_new(n);
    while (q-- && scanf(" %c %d %d", &op, &row, &col) == 3) {
        if (op == 'L') printf("%d\n", lift(g, row, col));
        else if (scanf("%d", &team) == 1) printf("%d\n", place(g, row, col, team));
    }
    return 0;
}
