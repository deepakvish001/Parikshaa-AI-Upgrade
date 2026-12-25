#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long time, weight;
    int id;
} Block;

static int by_ratio(const void* p, const void* q) {
    const Block *x = (const Block*)p, *y = (const Block*)q;
    long long left = x->weight * y->time, right = y->weight * x->time;
    return left > right ? -1 : left < right;
}

/* Lane c holds the farmers start[c] .. start[c + 1] - 1, front first. Writes k answers. */
void least_losses(int k, const int* start, const int* t, const int* w, long long* answers) {
    int all = start[k], size = 0;
    Block* blocks = (Block*)malloc(all * sizeof(Block));
    int* first = (int*)calloc(k + 1, sizeof(int));
    for (int c = 0; c < k; c++) {
        long long clock = 0, loss = 0;
        for (int j = start[c]; j < start[c + 1]; j++) {
            Block now = {t[j], w[j], 0};
            clock += t[j];
            loss += clock * w[j];
            while (size > first[c] && (int)(blocks[size - 1].weight * now.time) < (int)(now.weight * blocks[size - 1].time)) {
                size--;
                now.time += blocks[size].time;
                now.weight += blocks[size].weight;
            }
            now.id = size;
            blocks[size++] = now;
        }
        first[c + 1] = size;
        answers[c] = loss;
    }
    Block* sorted = (Block*)malloc(size * sizeof(Block));
    int* place = (int*)malloc(size * sizeof(int));
    memcpy(sorted, blocks, size * sizeof(Block));
    qsort(sorted, size, sizeof(Block), by_ratio);
    for (int p = 0; p < size; p++) place[sorted[p].id] = p + 1;
    long long* times = (long long*)calloc(size + 1, sizeof(long long));
    long long* weights = (long long*)calloc(size + 1, sizeof(long long));
    long long total = 0, all_weight = 0;
    for (int c = 0; c < k; c++) {
        total += answers[c];
        for (int i = first[c]; i < first[c + 1]; i++) {
            long long before = 0, weight_before = 0;
            for (int x = place[i]; x; x &= x - 1) {
                before += times[x];
                weight_before += weights[x];
            }
            total += before * blocks[i].weight + blocks[i].time * (all_weight - weight_before);
        }
        for (int i = first[c]; i < first[c + 1]; i++) {
            all_weight += blocks[i].weight;
            for (int x = place[i]; x <= size; x += x & -x) {
                times[x] += blocks[i].time;
                weights[x] += blocks[i].weight;
            }
        }
        answers[c] = total;
    }
    free(blocks);
    free(first);
    free(sorted);
    free(place);
    free(times);
    free(weights);
}

int main(void) {
    int k;
    if (scanf("%d", &k) != 1) return 0;
    int* start = (int*)calloc(k + 1, sizeof(int));
    int* t = (int*)malloc(100001 * sizeof(int));
    int* w = (int*)malloc(100001 * sizeof(int));
    long long* answers = (long long*)malloc(k * sizeof(long long));
    for (int c = 0; c < k; c++) {
        int m;
        scanf("%d", &m);
        start[c + 1] = start[c] + m;
        for (int j = start[c]; j < start[c + 1]; j++) scanf("%d %d", &t[j], &w[j]);
    }
    least_losses(k, start, t, w, answers);
    for (int c = 0; c < k; c++) printf("%lld\n", answers[c]);
    free(start);
    free(t);
    free(w);
    free(answers);
    return 0;
}
