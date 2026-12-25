#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

int heaviest_load(int c, int n, const int* p, const int* w) {
    static int head[3001], next[3001], size[3001], order[3000], todo[6002];
    static uint64_t* reach[3001];
    int words = c / 64 + 1;
    for (int board = n; board >= 1; board--) {
        next[board] = head[p[board - 1]];
        head[p[board - 1]] = board;
        size[board] += 1;
        size[p[board - 1]] += size[board];
    }
    int top = 0, filled = 0;
    if (head[0]) todo[top++] = head[0];
    while (top > 0) {
        int board = todo[--top];
        order[filled++] = board;
        if (next[board]) todo[top++] = next[board];
        if (head[board]) todo[top++] = head[board];
    }
    reach[0] = (uint64_t*)calloc(words, sizeof(uint64_t));
    reach[0][0] = 1;
    for (int place = 0; place < n; place++) {
        int board = order[place], s = w[board - 1], q = s / 64, r = s % 64;
        uint64_t* totals = reach[place];
        int end = place + size[board];
        if (!reach[place + 1]) reach[place + 1] = (uint64_t*)calloc(words, sizeof(uint64_t));
        if (!reach[end]) reach[end] = (uint64_t*)calloc(words, sizeof(uint64_t));
        if (!totals) continue;
        for (int k = q; k < words; k++) {
            uint64_t v = totals[k - q] << r;
            if (r > 0 && k > q) v |= totals[k - q - 1] >> (64 - r);
            reach[place + 1][k] |= v;
        }
        for (int k = 0; k < words; k++) reach[end][k] |= totals[k];
        free(totals);
        reach[place] = NULL;
    }
    int best = c;
    while (!(reach[n][best / 64] >> (best % 64) & 1)) best--;
    return best;
}

int main(void) {
    static int p[3000], w[3000];
    int n, c;
    if (scanf("%d %d", &n, &c) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &p[i], &w[i]);
    printf("%d\n", heaviest_load(c, n, p, w));
    return 0;
}
