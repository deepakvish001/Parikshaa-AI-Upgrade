#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int* sort_blocks;
static int by_blocks(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    if (sort_blocks[x] != sort_blocks[y]) return sort_blocks[y] - sort_blocks[x];
    return x - y;
}

/* c[i] frames of colour i + 1. Writes the loop and returns its length, or 0 when it cannot be done. */
int hang_frames(int m, const int* c, int k, int* loop) {
    int total = 0;
    for (int i = 0; i < m; i++) total += c[i];
    int changes = total - k;
    if (changes == 0) {
        if (m != 1) return 0;
        for (int i = 0; i < total; i++) loop[i] = 1;
        return total;
    }
    if (changes < (m > 2 ? m : 2)) return 0;
    int half = changes / 2;
    long long room = 0;
    for (int i = 0; i < m; i++) room += c[i] < half ? c[i] : half;
    if (room < changes) return 0;
    int* blocks = (int*)calloc(m, sizeof(int));
    int* order = (int*)calloc(m, sizeof(int));
    int spare = changes - m;
    for (int i = 0; i < m; i++) {
        int extra = (c[i] < half ? c[i] : half) - 1;
        if (extra > spare) extra = spare;
        blocks[i] = 1 + extra;
        spare -= extra;
        order[i] = i;
    }
    sort_blocks = blocks;
    qsort(order, m, sizeof(int), by_blocks);
    int* ring = (int*)calloc(changes, sizeof(int));
    int at = 0;
    for (int j = 0; j < m; j++)
        for (int t = 0; t < blocks[order[j]]; t++) {
            ring[at] = order[j] + 1;
            at += 2;
            if (at >= changes) at = 1;
        }
    char* done = (char*)calloc(m, 1);
    int next = 0;
    for (int p = 0; p < changes; p++) {
        int colour = ring[p], size = 1;
        if (!done[colour - 1]) {
            done[colour - 1] = 1;
            size = c[colour - 1] - blocks[colour - 1] + 1;
        }
        for (int t = 0; t < size; t++) loop[next++] = colour;
    }
    free(blocks);
    free(order);
    free(ring);
    free(done);
    return next;
}

int main(void) {
    int m, k;
    if (scanf("%d %d", &m, &k) != 2) return 0;
    int* c = (int*)calloc(m, sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d", &c[i]);
    static int loop[100005];
    int length = hang_frames(m, c, k, loop);
    if (length == 0) printf("-1");
    for (int i = 0; i < length; i++) printf(i ? " %d" : "%d", loop[i]);
    printf("\n");
    free(c);
    return 0;
}
