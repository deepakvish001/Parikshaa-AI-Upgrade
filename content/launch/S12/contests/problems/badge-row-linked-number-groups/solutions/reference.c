#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int sort_block = 1;

typedef struct {
    int l, r, id;
} Question;

static int by_block(const void* x, const void* y) {
    const Question *a = (const Question*)x, *b = (const Question*)y;
    int u = a->l / sort_block, v = b->l / sort_block;
    return u != v ? u - v : a->r - b->r;
}

static int *present, *length, *undo, top = 0;
static long long score = 0;

static void add_badge(int v, int keep) {
    if (present[v]) return;
    int a = length[v - 1], b = length[v + 1], t = a + b + 1;
    if (keep) {
        undo[top++] = v;
        undo[top++] = v - a;
        undo[top++] = length[v - a];
        undo[top++] = v + b;
        undo[top++] = length[v + b];
    }
    present[v] = 1;
    score += (long long)t * t - (long long)a * a - (long long)b * b;
    length[v - a] = t;
    length[v + b] = t;
}

/* Question i asks about positions l[i]..r[i] (from 1). Write its score to answer[i]. */
void link_scores(int n, const int* badge, int q, const int* from, const int* to, long long* answer) {
    int root = 1;
    while ((long long)(root + 1) * (root + 1) <= q) root++;
    sort_block = n / root + 1;
    Question* order = (Question*)malloc(q * sizeof(Question));
    for (int i = 0; i < q; i++) {
        order[i].l = from[i] - 1;
        order[i].r = to[i];
        order[i].id = i;
    }
    qsort(order, q, sizeof(Question), by_block);
    present = (int*)calloc(n + 2, sizeof(int));
    length = (int*)calloc(n + 2, sizeof(int));
    undo = (int*)malloc(5 * (n + 2) * sizeof(int));
    int last_block = -1, right = 0, edge = 0;
    for (int k = 0; k < q; k++) {
        int l = order[k].l, r = order[k].r;
        int current = l / sort_block;
        if (current != last_block) {
            last_block = current;
            memset(present, 0, (n + 2) * sizeof(int));
            memset(length, 0, (n + 2) * sizeof(int));
            score = 0;
            edge = (current + 1) * sort_block < n ? (current + 1) * sort_block : n;
            right = edge;
        }
        while (right < r) add_badge(badge[right++], 0);
        long long saved = score;
        for (int p = l; p < (r < edge ? r : edge); p++) add_badge(badge[p], 1);
        answer[order[k].id] = score;
        while (top > 0) {
            top -= 5;
            present[undo[top]] = 0;
            length[undo[top + 3]] = undo[top + 4];
            length[undo[top + 1]] = undo[top + 2];
        }
        score = saved;
    }
    free(order);
    free(present);
    free(length);
    free(undo);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* badge = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &badge[i]);
    int* from = (int*)malloc(q * sizeof(int));
    int* to = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d", &from[i], &to[i]);
    long long* answer = (long long*)calloc(q, sizeof(long long));
    link_scores(n, badge, q, from, to, answer);
    for (int i = 0; i < q; i++) printf("%lld\n", answer[i]);
    free(badge);
    free(from);
    free(to);
    free(answer);
    return 0;
}
