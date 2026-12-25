#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *top, *place, *base, *width;  // of a cave: the head of its chain, its place there; of a head: where its tree starts, its leaves

// Cuts the mine into heavy chains and returns the cells that all their trees need.
int cutIntoChains(int n, const int* p) {
    int* under = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n + 1; i++) under[i] = 1;
    int* heavy = (int*)calloc(n + 1, sizeof(int));
    int* len = (int*)calloc(n + 1, sizeof(int));
    top = (int*)calloc(n + 1, sizeof(int));
    place = (int*)calloc(n + 1, sizeof(int));
    base = (int*)calloc(n + 1, sizeof(int));
    width = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n + 1; i++) width[i] = 1;
    for (int v = n; v > 1; v--) under[p[v]] += under[v];
    for (int v = 2; v <= n; v++) {
        if (heavy[p[v]] == 0 || under[v] > under[heavy[p[v]]]) heavy[p[v]] = v;
    }
    for (int v = 1; v <= n; v++) {
        if (v > 1 && heavy[p[v]] == v) {
            top[v] = top[p[v]];
            place[v] = place[p[v]] + 1;
        } else {
            top[v] = v;
        }
        len[top[v]]++;
    }
    int cells = 0;
    for (int v = 1; v <= n; v++) {
        if (top[v] != v) continue;
        while (width[v] < len[v]) width[v] *= 2;
        base[v] = cells;
        cells += 2 * width[v];
    }
    return cells;
}
static long long *men, *metres, *ways;  // of a block of a chain: miners that join there, its length, their metres inside it
static long long everyone;  // the sum of the ways of all miners from cave 1

// Leaf v has changed: compute its ways and all blocks above it again.
void refresh(int v) {
    int b = base[top[v]], x = width[top[v]] + place[v];
    long long old = ways[b + 1];
    ways[b + x] = men[b + x] * metres[b + x];
    for (x >>= 1; x > 0; x >>= 1) {
        int l = b + 2 * x;
        men[b + x] = men[l] + men[l + 1];
        metres[b + x] = metres[l] + metres[l + 1];
        ways[b + x] = ways[l] + ways[l + 1] + metres[l] * men[l + 1];
    }
    everyone += ways[b + 1] - old;
}

// p[i] is the cave above cave i, w[i] the starting length of the tunnel between them. ops[i] is {1, v, x}, {2, v, y} or {3, v}.
// Return the answers of the lines of kind 3, in order.
// Writes the answers and returns how many there are.
int total_walk(int n, const int* p, const int* w, int q, int (*ops)[5], long long* answers) {
    int count = 0;
    int cells = cutIntoChains(n, p);
    men = (long long*)calloc(cells, sizeof(long long));
    metres = (long long*)calloc(cells, sizeof(long long));
    ways = (long long*)calloc(cells, sizeof(long long));
    for (int v = 2; v <= n; v++) metres[base[top[v]] + width[top[v]] + place[v]] = w[v];
    for (int v = 1; v <= n; v++) {
        if (top[v] != v) continue;
        for (int x = width[v] - 1; x > 0; x--) metres[base[v] + x] = metres[base[v] + 2 * x] + metres[base[v] + 2 * x + 1];
    }
    long long crowd = 0;
    everyone = 0;
    for (int t = 0; t < q; t++) {
        int v = ops[t][1];
        if (ops[t][0] == 1) {
            crowd += ops[t][2];
            for (; v > 0; v = p[top[v]]) {
                men[base[top[v]] + width[top[v]] + place[v]] += ops[t][2];
                refresh(v);
            }
            continue;
        }
        if (ops[t][0] == 2) {
            metres[base[top[v]] + width[top[v]] + place[v]] = ops[t][2];
            refresh(v);
            continue;
        }
        long long way = 0, shared = 0;
        for (; v > 0; v = p[top[v]]) {
            int b = base[top[v]], x = width[top[v]] + place[v];
            long long here = men[b + x], length = metres[b + x], inside = ways[b + x], below = 0;
            for (; x > 1; x >>= 1) {
                if (x % 2 == 0) {
                    below += men[b + x + 1];
                    continue;
                }
                int l = b + x - 1;
                inside += ways[l] + metres[l] * here;
                here += men[l];
                length += metres[l];
            }
            shared += inside + length * below;
            way += length;
        }
        answers[count++] = crowd * way + everyone - 2 * shared;
    }
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &p[i]);
    int* w = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &w[i]);
    const int need[] = {0, 3, 3, 2};  // how many numbers a line of each kind has
    int (*ops)[5] = calloc(q, sizeof(*ops));
    for (int i = 0; i < q; i++) {
        scanf("%d", &ops[i][0]);
        for (int j = 1; j < need[ops[i][0]]; j++) scanf("%d", &ops[i][j]);
    }
    long long* answers = (long long*)malloc(q * sizeof(long long));
    int count = total_walk(n, p, w, q, ops, answers);
    for (int i = 0; i < count; i++) printf("%lld\n", answers[i]);
    return 0;
}
