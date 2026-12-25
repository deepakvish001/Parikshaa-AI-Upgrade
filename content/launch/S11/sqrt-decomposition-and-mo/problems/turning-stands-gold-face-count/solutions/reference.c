#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define T 100000
#define B 300

static int table_[B * (B + 1) / 2 + 1];
static int step_[T + 1];
static int block_[T / 512 + 1];

static void change(int p, int s, int d, int by) {
    if (p <= B) {
        int first = p * (p - 1) / 2;
        for (int c = s; c < s + d; c++) table_[first + c] += by;
        return;
    }
    for (int start = s; start <= T; start += p) {
        step_[start] += by;
        block_[start >> 9] += by;
        int end = start + d;
        if (end <= T) {
            step_[end] -= by;
            block_[end >> 9] -= by;
        }
    }
}

/* events[i] is {1, p, s, d}, {2, j, 0, 0} or {3, t, 0, 0}. Writes the answers of type 3 and returns their number. */
int gold_counts(int e, int events[][4], int* out) {
    int m = 0, placed = 0;
    int* stand = (int*)malloc(e * sizeof(int));
    for (int i = 0; i < e; i++) {
        int* ev = events[i];
        if (ev[0] == 1) {
            stand[placed++] = i;
            change(ev[1], ev[2], ev[3], 1);
        } else if (ev[0] == 2) {
            int* st = events[stand[ev[1] - 1]];
            change(st[1], st[2], st[3], -1);
        } else {
            int t = ev[1], gold = 0;
            for (int k = 0; k < (t >> 9); k++) gold += block_[k];
            for (int k = t >> 9 << 9; k <= t; k++) gold += step_[k];
            for (int p = 1; p <= B; p++) gold += table_[p * (p - 1) / 2 + t % p];
            out[m++] = gold;
        }
    }
    free(stand);
    return m;
}

int main(void) {
    int e;
    if (scanf("%d", &e) != 1) return 0;
    int (*events)[4] = calloc(e, sizeof(*events));
    int* out = (int*)malloc(e * sizeof(int));
    for (int i = 0; i < e; i++) {
        scanf("%d %d", &events[i][0], &events[i][1]);
        if (events[i][0] == 1) scanf("%d %d", &events[i][2], &events[i][3]);
    }
    int m = gold_counts(e, events, out);
    for (int i = 0; i < m; i++) printf("%d\n", out[i]);
    return 0;
}
