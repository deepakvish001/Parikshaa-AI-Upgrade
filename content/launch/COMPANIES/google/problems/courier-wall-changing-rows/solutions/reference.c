#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int type, i, l, r, c;
    char s[9];
} Event;

typedef struct {
    int out[8];
    int jam[8];
} Block;

static void set_row(Block* b, int w, int i, const char* s) {
    for (int c = 0; c < w; c++) {
        int to = c;
        if (s[c] == 'L' && c > 0) to = c - 1;
        else if (s[c] == 'R' && c < w - 1) to = c + 1;
        b->out[c] = to;
        b->jam[c] = s[c] == 'X' ? i + 1 : 0;
    }
}

static void pull(Block* t, int w, int node) {
    const Block* a = &t[2 * node];
    const Block* b = &t[2 * node + 1];
    for (int c = 0; c < w; c++) {
        int mid = a->out[c];
        if (a->jam[c]) {
            t[node].out[c] = mid;
            t[node].jam[c] = a->jam[c];
        } else {
            t[node].out[c] = b->out[mid];
            t[node].jam[c] = b->jam[mid];
        }
    }
}
/* wall[i] is row i + 1. Write row and column of every type 2 event into rows and cols; return their number. */
int track_parcels(int h, int w, char (*wall)[9], int q, const Event* events, int* rows, int* cols) {
    int size = 1;
    while (size < h) size *= 2;
    Block* t = (Block*)calloc(2 * size, sizeof(Block));
    for (int n = 0; n < 2 * size; n++)
        for (int c = 0; c < 8; c++) t[n].out[c] = c;
    for (int i = 0; i < h; i++) set_row(&t[size + i], w, i, wall[i]);
    for (int node = size - 1; node > 0; node--) pull(t, w, node);
    int count = 0;
    for (int k = 0; k < q; k++) {
        const Event* e = &events[k];
        if (e->type == 1) {
            set_row(&t[size + e->i - 1], w, e->i - 1, e->s);
            for (int node = (size + e->i - 1) / 2; node > 0; node /= 2) pull(t, w, node);
            continue;
        }
        int first[40], last[40], a = 0, b = 0;
        for (int lo = size + e->l - 1, hi = size + e->r; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) first[a++] = lo++;
            if (hi & 1) last[b++] = --hi;
        }
        while (b > 0) first[a++] = last[--b];
        int c = e->c - 1, stuck = 0;
        for (int x = 0; x < a && !stuck; x++) {
            stuck = t[first[x]].jam[c];
            c = t[first[x]].out[c];
        }
        rows[count] = stuck;
        cols[count] = c + 1;
        count++;
    }
    free(t);
    return count;
}

int main(void) {
    int h, w, q;
    if (scanf("%d %d %d", &h, &w, &q) != 3) return 0;
    char (*wall)[9] = malloc((size_t)h * 9);
    for (int i = 0; i < h; i++) scanf("%8s", wall[i]);
    Event* events = (Event*)calloc(q, sizeof(Event));
    for (int k = 0; k < q; k++) {
        Event* e = &events[k];
        scanf("%d", &e->type);
        if (e->type == 1) scanf("%d %8s", &e->i, e->s);
        else scanf("%d %d %d", &e->l, &e->r, &e->c);
    }
    int* rows = (int*)malloc(sizeof(int) * q);
    int* cols = (int*)malloc(sizeof(int) * q);
    int count = track_parcels(h, w, wall, q, events, rows, cols);
    for (int k = 0; k < count; k++) printf("%d %d\n", rows[k], cols[k]);
    return 0;
}
