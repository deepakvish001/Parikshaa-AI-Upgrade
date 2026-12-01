#include <stdio.h>
#include <stdlib.h>

typedef struct { int score, pos; } Team;

static Team p[200000];
static int ans[200000];

/* Highest score first. */
static int by_score_desc(const void *x, const void *y) {
    int a = ((const Team *)x)->score, b = ((const Team *)y)->score;
    return (a < b) - (a > b);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        scanf("%d", &p[i].score);
        p[i].pos = i;
    }
    qsort(p, n, sizeof(Team), by_score_desc);
    int rank = 0, prev = -1;
    for (int t = 0; t < n; t++) {
        if (p[t].score != prev) {
            rank++;
            prev = p[t].score;
        }
        ans[p[t].pos] = rank;
    }
    for (int i = 0; i < n; i++) {
        if (i > 0) putchar(' ');
        printf("%d", ans[i]);
    }
    putchar('\n');
    return 0;
}
