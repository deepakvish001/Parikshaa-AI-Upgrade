#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long add, low, high;
} Block;

static long long run(const Block* b, long long h) {
    long long t = h + b->add;
    if (t < b->low) t = b->low;
    if (t > b->high) t = b->high;
    return t;
}

static void join(Block* tree, int node) {
    const Block* a = &tree[2 * node];
    const Block* b = &tree[2 * node + 1];
    Block joined = {a->add + b->add, run(b, a->low), run(b, a->high)};
    tree[node] = joined;
}
/* Writes the answers into answers[] and returns how many there are. */
int replay_ledger(long long limit, int n, const long long* orders, int q, long long (*requests)[4], long long* answers) {
    int size = 1, count = 0;
    while (size < n) size *= 2;
    Block* tree = (Block*)malloc(2 * size * sizeof(Block));
    for (int i = 0; i < 2 * size; i++) {
        tree[i].add = 0;
        tree[i].low = 0;
        tree[i].high = limit;
    }
    for (int i = 0; i < n; i++) tree[size + i].add = orders[i];
    for (int node = size - 1; node > 0; node--) join(tree, node);
    for (int k = 0; k < q; k++) {
        if (requests[k][0] == 1) {
            int node = size + (int)requests[k][1] - 1;
            tree[node].add = requests[k][2];
            for (node /= 2; node > 0; node /= 2) join(tree, node);
            continue;
        }
        long long holding = requests[k][3];
        int later[64], top = 0;
        for (int left = (int)requests[k][1] - 1 + size, right = (int)requests[k][2] + size; left < right; left /= 2, right /= 2) {
            if (left & 1) holding = run(&tree[left++], holding);
            if (right & 1) later[top++] = --right;
        }
        while (top > 0) holding = run(&tree[later[--top]], holding);
        answers[count++] = holding;
    }
    free(tree);
    return count;
}

int main(void) {
    int n, q;
    long long limit;
    if (scanf("%d %d %lld", &n, &q, &limit) != 3) return 0;
    long long* orders = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &orders[i]);
    long long (*requests)[4] = malloc(q * sizeof(*requests));
    for (int k = 0; k < q; k++) {
        scanf("%lld %lld %lld", &requests[k][0], &requests[k][1], &requests[k][2]);
        requests[k][3] = 0;
        if (requests[k][0] == 2) scanf("%lld", &requests[k][3]);
    }
    long long* answers = (long long*)malloc(q * sizeof(long long));
    int count = replay_ledger(limit, n, orders, q, requests, answers);
    for (int i = 0; i < count; i++) printf("%lld\n", answers[i]);
    free(orders);
    free(requests);
    free(answers);
    return 0;
}
