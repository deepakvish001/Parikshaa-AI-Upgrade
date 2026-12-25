#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int key, id; } Row;

static int falling(const void* a, const void* b) {
    return ((const Row*)b)->key - ((const Row*)a)->key;
}

/* question j: start at pole starts[j], height at least needs[j], take the ks[j]-th one. */
void find_poles(int n, const int* height, int q, const int* starts, const int* needs, const int* ks, int* answer) {
    int* tree = calloc(n + 1, sizeof(int));
    Row* tall = malloc(n * sizeof(Row));
    Row* order = malloc(q * sizeof(Row));
    for (int i = 0; i < n; i++) tall[i] = (Row){height[i], i};
    for (int j = 0; j < q; j++) order[j] = (Row){needs[j], j};
    qsort(tall, n, sizeof(Row), falling);
    qsort(order, q, sizeof(Row), falling);
    int top = 1;
    while (top * 2 <= n) top *= 2;
    int active = 0;
    for (int t = 0; t < q; t++) {
        int j = order[t].id;
        while (active < n && tall[active].key >= needs[j]) {
            for (int i = tall[active].id + 1; i <= n; i += i & -i) tree[i] += 1;
            active++;
        }
        answer[j] = -1;
        int rank = ks[j];
        for (int i = starts[j] - 1; i > 0; i -= i & -i) rank += tree[i];
        if (rank > active) continue;
        int pos = 0;
        for (int step = top; step > 0; step /= 2) {
            if (pos + step <= n && tree[pos + step] < rank) {
                pos += step;
                rank -= tree[pos];
            }
        }
        answer[j] = pos + 1;
    }
    free(tree); free(tall); free(order);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* height = malloc(n * sizeof(int));
    int* starts = malloc(q * sizeof(int));
    int* needs = malloc(q * sizeof(int));
    int* ks = malloc(q * sizeof(int));
    int* answer = malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &height[i]);
    for (int i = 0; i < q; i++) scanf("%d %d %d", &starts[i], &needs[i], &ks[i]);
    find_poles(n, height, q, starts, needs, ks, answer);
    for (int i = 0; i < q; i++) printf("%d\n", answer[i]);
    return 0;
}
