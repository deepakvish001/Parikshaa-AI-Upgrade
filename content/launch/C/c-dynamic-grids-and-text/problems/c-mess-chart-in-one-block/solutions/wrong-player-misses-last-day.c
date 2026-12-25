#include <stdio.h>
#include <stdlib.h>

int *make_chart(int r, int c) {
    return calloc((size_t)r * (size_t)c, sizeof(int));
}

int *cell(int *chart, int r, int c, int day, int player) {
    (void)r;
    return chart + day * c + player;
}

int day_total(const int *chart, int r, int c, int day) {
    (void)r;
    int sum = 0;
    for (int p = 0; p < c; p++) sum += chart[day * c + p];
    return sum;
}

int player_total(const int *chart, int r, int c, int player) {
    int sum = 0;
    for (int d = 0; d + 1 < r; d++) sum += chart[d * c + player];
    return sum;
}

int main(void) {
    int r, c, q;
    if (scanf("%d %d %d", &r, &c, &q) != 3) return 0;
    int *chart = make_chart(r, c);
    for (int k = 0; k < r * c; k++)
        if (scanf("%d", &chart[k]) != 1) return 0;
    while (q--) {
        int kind, x, p, v;
        if (scanf("%d %d", &kind, &x) != 2) return 0;
        if (kind == 1) {
            if (scanf("%d %d", &p, &v) != 2) return 0;
            *cell(chart, r, c, x, p) += v;
        } else if (kind == 2) {
            printf("%d\n", day_total(chart, r, c, x));
        } else if (kind == 3) {
            printf("%d\n", player_total(chart, r, c, x));
        } else {
            printf("%d\n", chart[x]);
        }
    }
    for (int k = 0; k < r * c; k++) printf("%d%c", chart[k], k + 1 < r * c ? ' ' : '\n');
    free(chart);
    return 0;
}
