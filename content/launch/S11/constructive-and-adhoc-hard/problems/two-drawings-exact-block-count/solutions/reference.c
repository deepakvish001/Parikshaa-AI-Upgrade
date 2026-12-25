#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const int* sort_value;
static int by_value(const void* x, const void* y) {
    int a = *(const int*)x, b = *(const int*)y;
    if (sort_value[a] != sort_value[b]) return sort_value[b] - sort_value[a];
    return a - b;
}

/* r and c: tallest stack of each row and column. Returns the n*m heights row by row, or NULL if there is no model. */
int* build_model(int n, const int* r, int m, const int* c, long long V) {
    int top_r = 0, top_c = 0;
    for (int i = 0; i < n; i++)
        if (r[i] > top_r) top_r = r[i];
    for (int j = 0; j < m; j++)
        if (c[j] > top_c) top_c = c[j];
    if (top_r != top_c) return NULL;
    int rows[300], cols[300];
    for (int i = 0; i < n; i++) rows[i] = i;
    for (int j = 0; j < m; j++) cols[j] = j;
    sort_value = r;
    qsort(rows, n, sizeof(int), by_value);
    sort_value = c;
    qsort(cols, m, sizeof(int), by_value);
    int* grid = (int*)calloc((size_t)n * m, sizeof(int));
    long long low = 0, high = 0;
    for (int i = 0, j = 0; i < n || j < m;) {
        int need_row = i < n ? r[rows[i]] : -1;
        int need_col = j < m ? c[cols[j]] : -1;
        int h = need_row > need_col ? need_row : need_col;
        int a = need_row == h ? rows[i] : rows[0];
        int b = need_col == h ? cols[j] : cols[0];
        grid[a * m + b] = h;
        low += h;
        if (need_row == h) i++;
        if (need_col == h) j++;
    }
    for (int a = 0; a < n; a++)
        for (int b = 0; b < m; b++) high += r[a] < c[b] ? r[a] : c[b];
    if (V < low || V > high) {
        free(grid);
        return NULL;
    }
    long long extra = V - low;
    for (int a = 0; a < n; a++) {
        for (int b = 0; b < m; b++) {
            long long add = (r[a] < c[b] ? r[a] : c[b]) - grid[a * m + b];
            if (add > extra) add = extra;
            grid[a * m + b] += (int)add;
            extra -= add;
        }
    }
    return grid;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, m, r[300], c[300];
        long long V;
        if (scanf("%d %d %lld", &n, &m, &V) != 3) return 0;
        for (int i = 0; i < n; i++) scanf("%d", &r[i]);
        for (int j = 0; j < m; j++) scanf("%d", &c[j]);
        int* grid = build_model(n, r, m, c, V);
        if (grid == NULL) {
            puts("-1");
            continue;
        }
        for (int a = 0; a < n; a++) {
            for (int b = 0; b < m; b++) printf("%s%d", b ? " " : "", grid[a * m + b]);
            putchar('\n');
        }
        free(grid);
    }
    return 0;
}
