#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define ROOM (1 << 22)
static int L[ROOM], R[ROOM], low_[ROOM], high_[ROOM], gp[ROOM], used;

static void pull(int v) {
    int x = L[v], y = R[v];
    if (x && y) {
        low_[v] = low_[x];
        high_[v] = high_[y];
        int best = gp[x] > gp[y] ? gp[x] : gp[y];
        gp[v] = best > low_[y] - high_[x] ? best : low_[y] - high_[x];
    } else {
        int c = x ? x : y;
        low_[v] = low_[c];
        high_[v] = high_[c];
        gp[v] = gp[c];
    }
}

static void add_book(int* v, int lo, int hi, int number) {
    if (!*v) *v = ++used;
    if (lo == hi) {
        low_[*v] = high_[*v] = number;
        return;
    }
    int mid = lo + (hi - lo) / 2;
    if (number <= mid) add_book(&L[*v], lo, mid, number);
    else add_book(&R[*v], mid + 1, hi, number);
    pull(*v);
}

static int cut_out(int* v, int lo, int hi, int a, int b) {
    if (!*v || b < lo || hi < a) return 0;
    if (a <= lo && hi <= b) {
        int whole = *v;
        *v = 0;
        return whole;
    }
    int mid = lo + (hi - lo) / 2;
    int w = ++used;
    L[w] = cut_out(&L[*v], lo, mid, a, b);
    R[w] = cut_out(&R[*v], mid + 1, hi, a, b);
    if (L[*v] || R[*v]) pull(*v);
    else *v = 0;
    if (!L[w] && !R[w]) return 0;
    pull(w);
    return w;
}

static int merge_trees(int v, int w) {
    if (!v || !w) return v ? v : w;
    L[v] = merge_trees(L[v], L[w]);
    R[v] = merge_trees(R[v], R[w]);
    pull(v);
    return v;
}

/* books[i] is {room, number}; moves[j] is {u, v, a, b}. Writes the two gaps of every move into out. */
void widest_gaps(int s, int n, int (*books)[2], int q, int (*moves)[4], int (*out)[2]) {
    used = 0;
    int* root = calloc(s + 1, sizeof(int));
    for (int i = 0; i < n; i++) add_book(&root[books[i][0]], 1, 1000000000, books[i][1]);
    for (int j = 0; j < q; j++) {
        int u = moves[j][0], v = moves[j][1];
        int piece = cut_out(&root[u], 1, 1000000000, moves[j][2], moves[j][3]);
        root[v] = merge_trees(root[v], piece);
        out[j][0] = gp[root[u]];
        out[j][1] = gp[root[v]];
    }
    free(root);
}

int main(void) {
    int n, s, q;
    if (scanf("%d %d %d", &n, &s, &q) != 3) return 0;
    int (*books)[2] = malloc(n * sizeof *books);
    for (int i = 0; i < n; i++) scanf("%d %d", &books[i][0], &books[i][1]);
    int (*moves)[4] = malloc(q * sizeof *moves);
    for (int j = 0; j < q; j++) scanf("%d %d %d %d", &moves[j][0], &moves[j][1], &moves[j][2], &moves[j][3]);
    int (*out)[2] = malloc(q * sizeof *out);
    widest_gaps(s, n, books, q, moves, out);
    for (int j = 0; j < q; j++) printf("%d %d\n", out[j][0], out[j][1]);
    return 0;
}
