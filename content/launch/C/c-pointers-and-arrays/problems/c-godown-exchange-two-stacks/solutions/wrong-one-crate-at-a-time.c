#include <stdio.h>

static void flip(int *from, int *to) {
    while (to - from > 1) {
        to--;
        int t = *from;
        *from = *to;
        *to = t;
        from++;
    }
}

void exchange(int *a, int x, int *b, int y) {
    int *end = b + y;
    int mid = (int)(b - a) - x;
    (void)flip;
    for (int t = 0; t < y; t++) {
        int v = b[t];
        for (int *p = b + t; p > a + t; p--) *p = p[-1];
        a[t] = v;
    }
    for (int t = 0; t < x; t++) {
        int v = a[y];
        for (int *p = a + y; p + 1 < end; p++) *p = p[1];
        end[-1] = v;
    }
}

int main(void) {
    static int row[100000];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++)
        if (scanf("%d", &row[i]) != 1) return 0;
    while (q--) {
        int i, x, j, y;
        if (scanf("%d %d %d %d", &i, &x, &j, &y) != 4) return 0;
        exchange(row + i - 1, x, row + j - 1, y);
    }
    for (int i = 0; i < n; i++) printf("%d%c", row[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
