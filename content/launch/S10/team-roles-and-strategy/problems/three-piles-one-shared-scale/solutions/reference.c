#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long minutes, rate, inside;
} Block;

static int by_rate(const void* x, const void* y) {
    const Block* a = x;
    const Block* b = y;
    long long left = a->rate * b->minutes, right = b->rate * a->minutes;
    return (left < right) - (left > right);
}

/* d and w list the slips pile after pile, top slip first; size has the three pile sizes. */
long long least_fees(const int size[3], const int* d, const int* w) {
    int n = size[0] + size[1] + size[2];
    Block* blocks = malloc(n * sizeof(Block));
    int count = 0, at = 0;
    for (int p = 0; p < 3; p++) {
        int base = count;
        for (int i = 0; i < size[p]; i++, at++) {
            Block b = {d[at], w[at], (long long)d[at] * w[at]};
            while (count > base && b.rate * blocks[count - 1].minutes > blocks[count - 1].rate * b.minutes) {
                Block top = blocks[--count];
                b.inside += top.inside + b.rate * top.minutes;
                b.minutes += top.minutes;
                b.rate += top.rate;
            }
            blocks[count++] = b;
        }
    }
    qsort(blocks, count, sizeof(Block), by_rate);
    long long clock = 0, total = 0;
    for (int i = 0; i < count; i++) {
        total += blocks[i].rate * clock + blocks[i].inside;
        clock += blocks[i].minutes;
    }
    free(blocks);
    return total;
}

int main(void) {
    int size[3];
    if (scanf("%d %d %d", &size[0], &size[1], &size[2]) != 3) return 0;
    int n = size[0] + size[1] + size[2];
    int* d = malloc(n * sizeof(int));
    int* w = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &d[i], &w[i]);
    printf("%lld\n", least_fees(size, d, w));
    return 0;
}
