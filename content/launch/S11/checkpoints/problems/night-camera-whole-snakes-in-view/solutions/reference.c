#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long x, y;
    int turn, id;
} Dir;

static int half_of(const Dir* a) {
    return a->y < 0 || (a->y == 0 && a->x < 0);
}

static int in_order(const void* p, const void* q) {
    const Dir *a = p, *b = q;
    if (a->turn != b->turn) return a->turn < b->turn ? -1 : 1;
    int ha = half_of(a), hb = half_of(b);
    if (ha != hb) return ha - hb;
    long long cross = a->x * b->y - a->y * b->x;
    return cross > 0 ? -1 : cross < 0 ? 1 : 0;
}
/* (c, d) gives the width of the view; s[4*i .. 4*i+3] = x1, y1, x2, y2. Return the largest count. */
int best_view(int c, int d, int n, const int* s) {
    Dir* begins = malloc(2 * n * sizeof(Dir));
    Dir* ends = malloc(2 * n * sizeof(Dir));
    Dir* far = malloc(n * sizeof(Dir));
    for (int i = 0; i < n; i++) {
        long long x1 = s[4 * i], y1 = s[4 * i + 1], x2 = s[4 * i + 2], y2 = s[4 * i + 3];
        if (x1 * y2 - y1 * x2 < 0) {
            long long t = x1;
            x1 = x2;
            x2 = t;
            t = y1;
            y1 = y2;
            y2 = t;
        }
        Dir a = {x1, y1, 0, i}, e = {x2, y2, 0, i}, f = {x1 * c - y1 * d, x1 * d + y1 * c, 0, i};
        if (in_order(&e, &a) < 0) e.turn = 1;
        if (in_order(&f, &a) < 0) f.turn = 1;
        begins[i] = a;
        ends[i] = e;
        far[i] = f;
        a.turn++;
        e.turn++;
        a.id = e.id = n + i;
        begins[n + i] = a;
        ends[n + i] = e;
    }
    Dir* mine = malloc(n * sizeof(Dir));
    memcpy(mine, begins, n * sizeof(Dir));
    qsort(begins, 2 * n, sizeof(Dir), in_order);
    qsort(ends, 2 * n, sizeof(Dir), in_order);
    qsort(mine, n, sizeof(Dir), in_order);
    int* state = calloc(2 * n, sizeof(int));
    int best = 0, seen = 0, gone = 0, come = 0;
    for (int k = 0; k < n; k++) {
        while (gone < 2 * n && in_order(&begins[gone], &mine[k]) < 0) {
            int j = begins[gone++].id;
            if (state[j] == 1) seen--;
            state[j] = 2;
        }
        while (come < 2 * n && in_order(&ends[come], &far[mine[k].id]) <= 0) {
            int j = ends[come++].id;
            if (state[j] == 0) {
                state[j] = 1;
                seen++;
            }
        }
        if (seen > best) best = seen;
    }
    free(begins);
    free(ends);
    free(far);
    free(mine);
    free(state);
    return best;
}

int main(void) {
    int n, c, d;
    if (scanf("%d %d %d", &n, &c, &d) != 3) return 0;
    int* s = malloc(4 * n * sizeof(int));
    for (int i = 0; i < 4 * n; i++) scanf("%d", &s[i]);
    printf("%d\n", best_view(c, d, n, s));
    return 0;
}
