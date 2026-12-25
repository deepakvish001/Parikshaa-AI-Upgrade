#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int res_[90][90], level_[90], at_[90], nodes_;

static int push_(int u, int t, int limit) {
    if (u == t) return limit;
    for (; at_[u] < nodes_; at_[u]++) {
        int v = at_[u];
        if (res_[u][v] > 0 && level_[v] == level_[u] + 1) {
            int got = push_(v, t, limit < res_[u][v] ? limit : res_[u][v]);
            if (got) {
                res_[u][v] -= got;
                res_[v][u] += got;
                return got;
            }
        }
    }
    return 0;
}

static int flow_(int s, int t) {
    int total = 0, q[90];
    while (1) {
        for (int i = 0; i < nodes_; i++) level_[i] = -1, at_[i] = 0;
        level_[s] = 0;
        q[0] = s;
        int size = 1;
        for (int h = 0; h < size; h++)
            for (int v = 0; v < nodes_; v++)
                if (res_[q[h]][v] > 0 && level_[v] < 0) {
                    level_[v] = level_[q[h]] + 1;
                    q[size++] = v;
                }
        if (level_[t] < 0) return total;
        int got;
        while ((got = push_(s, t, 1000000000)) > 0) total += got;
    }
}

static int loops_(int start, int goal) {
    char seen[90] = {0};
    int stack[90], size = 1;
    stack[0] = start;
    seen[start] = 1;
    while (size > 0) {
        int u = stack[--size];
        for (int v = 1; v < nodes_ - 1; v++) {
            if (seen[v] || res_[u][v] <= 0 || (u == start && v == goal)) continue;
            if (v == goal) return 1;
            seen[v] = 1;
            stack[size++] = v;
        }
    }
    return 0;
}
/* cap and out are r*c long, row by row. Return 0 if there is no filling; else fill out and return 1. */
int fixed_cells(int r, int c, const int* row_need, const int* col_need, const int* cap, int* out) {
    nodes_ = r + c + 2;
    int s = 0, t = nodes_ - 1;
    memset(res_, 0, sizeof res_);
    int rows = 0, cols = 0;
    for (int i = 0; i < r; i++) {
        res_[s][1 + i] = row_need[i];
        rows += row_need[i];
        for (int j = 0; j < c; j++) res_[1 + i][1 + r + j] = cap[i * c + j];
    }
    for (int j = 0; j < c; j++) {
        res_[1 + r + j][t] = col_need[j];
        cols += col_need[j];
    }
    if (rows != cols || flow_(s, t) != rows) return 0;
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) {
            int row = 1 + i, col = 1 + r + j, x = res_[col][row];
            int differs = (x < cap[i * c + j] && loops_(col, row)) || (x > 0 && loops_(row, col));
            out[i * c + j] = differs ? -1 : x;
        }
    return 1;
}

int main(void) {
    int r, c, rn[40], cn[40];
    static int cap[1600], out[1600];
    if (scanf("%d %d", &r, &c) != 2) return 0;
    for (int i = 0; i < r; i++) scanf("%d", &rn[i]);
    for (int j = 0; j < c; j++) scanf("%d", &cn[j]);
    for (int i = 0; i < r * c; i++) scanf("%d", &cap[i]);
    if (!fixed_cells(r, c, rn, cn, cap, out)) {
        puts("NO");
        return 0;
    }
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) printf("%d%c", out[i * c + j], j + 1 < c ? ' ' : '\n');
    return 0;
}
