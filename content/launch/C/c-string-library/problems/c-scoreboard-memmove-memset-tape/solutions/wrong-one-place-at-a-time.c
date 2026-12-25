#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void fill(int *a, int len, int v) {
    for (int i = 0; i < len; i++) a[i] = v;
}

void insert_cells(int *score, int n, int p, int k, int v) {
    if (k > n - p) k = n - p;
    for (int t = 0; t < k; t++) {
        memmove(score + p + 1, score + p, (size_t)(n - p - 1) * sizeof *score);
        score[p] = v;
    }
}

void delete_cells(int *score, int n, int p, int k, int v) {
    if (k > n - p) k = n - p;
    memmove(score + p, score + p + k, (size_t)(n - p - k) * sizeof *score);
    fill(score + n - k, k, v);
}

void copy_cells(int *score, int from, int to, int len) {
    memmove(score + to, score + from, (size_t)len * sizeof *score);
}

#define EDGE 8
#define MARK 123456789
static int store[100000 + 2 * EDGE];

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n + 2 * EDGE; i++) store[i] = MARK;
    int *score = store + EDGE;
    for (int i = 0; i < n; i++)
        if (scanf("%d", &score[i]) != 1) return 0;
    while (q--) {
        char op;
        int a, b, c;
        if (scanf(" %c %d", &op, &a) != 2) return 0;
        if (op == 'P') {
            printf("%d\n", score[a]);
            continue;
        }
        if (scanf("%d %d", &b, &c) != 2) return 0;
        if (op == 'I') insert_cells(score, n, a, b, c);
        else if (op == 'D') delete_cells(score, n, a, b, c);
        else copy_cells(score, a, b, c);
        for (int i = 0; i < EDGE; i++)
            if (store[i] != MARK || score[n + i] != MARK) {
                printf("overflow\n");
                return 0;
            }
    }
    for (int i = 0; i < n; i++) printf("%d%c", score[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
