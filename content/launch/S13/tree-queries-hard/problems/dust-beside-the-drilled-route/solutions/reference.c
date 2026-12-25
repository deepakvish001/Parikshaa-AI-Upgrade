#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *under, *top, *first;  // of a cave: caves in its part (with itself), the head of its chain, its number in the walk order

// Numbers the caves 1..n so that a chain and the part below a cave are both blocks.
void numberCaves(int n, const int* p) {
    under = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n + 1; i++) under[i] = 1;
    top = (int*)calloc(n + 1, sizeof(int));
    first = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n + 1; i++) first[i] = 1;
    int* heavy = (int*)calloc(n + 1, sizeof(int));
    int* free = (int*)calloc(n + 1, sizeof(int));
    under[0] = 0;
    for (int v = n; v > 1; v--) under[p[v]] += under[v];
    for (int v = 2; v <= n; v++) {
        if (heavy[p[v]] == 0 || under[v] > under[heavy[p[v]]]) heavy[p[v]] = v;
    }
    for (int v = 1; v <= n; v++) {
        top[v] = v;
        if (v > 1 && heavy[p[v]] == v) {
            top[v] = top[p[v]];
            first[v] = first[p[v]] + 1;
        } else if (v > 1) {
            first[v] = free[p[v]];
            free[p[v]] += under[v];
        }
        free[v] = first[v] + 1 + under[heavy[v]];
    }
}
static long long *turnsAt, *tops;  // Fenwick trees: route differences, and additions to whole parts

void add(long long* tree, int n, int i, long long x) {
    for (; i <= n; i += i & -i) tree[i] += x;
}

long long prefix(long long* tree, int i) {
    long long s = 0;
    for (; i > 0; i &= i - 1) s += tree[i];
    return s;
}

void wholePart(int n, int w, long long x) {
    add(tops, n, first[w], x);
    add(tops, n, first[w] + under[w], -x);
}

// The dust in all caves from cave 1 down to w.
long long fromMouth(int w) {
    if (w == 0) return 0;
    long long drilled = prefix(turnsAt, first[w] + under[w] - 1) - prefix(turnsAt, first[w] - 1);
    return prefix(tops, first[w]) - drilled;
}

// p[i] is the cave from which cave i was dug. ops[i] is one line: {1, u, v, x} or {2, u, v}.
// Return the answers of the lines of kind 2, in order.
// Writes the answers and returns how many there are.
int dust_on_route(int n, const int* p, int q, int (*ops)[5], long long* answers) {
    int count = 0;
    numberCaves(n, p);
    turnsAt = (long long*)calloc(n + 2, sizeof(long long));
    tops = (long long*)calloc(n + 2, sizeof(long long));
    for (int t = 0; t < q; t++) {
        int a = ops[t][1], b = ops[t][2], u = a, v = b;
        while (top[u] != top[v]) {
            if (top[u] > top[v]) u = p[top[u]];
            else v = p[top[v]];
        }
        int high = u < v ? u : v;  // the highest cave of the route
        int above = p[high];
        if (ops[t][0] == 1) {
            long long x = ops[t][3];
            add(turnsAt, n, first[a], x);
            add(turnsAt, n, first[b], x);
            add(turnsAt, n, first[high], -x);
            wholePart(n, high, x);
            if (above > 0) add(turnsAt, n, first[above], -x);
            if (above > 0) wholePart(n, above, x);
            continue;
        }
        answers[count++] = fromMouth(a) + fromMouth(b) - fromMouth(high) - fromMouth(above);
    }
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &p[i]);
    const int need[] = {0, 4, 3};  // how many numbers a line of each kind has
    int (*ops)[5] = calloc(q, sizeof(*ops));
    for (int i = 0; i < q; i++) {
        scanf("%d", &ops[i][0]);
        for (int j = 1; j < need[ops[i][0]]; j++) scanf("%d", &ops[i][j]);
    }
    long long* answers = (long long*)malloc(q * sizeof(long long));
    int count = dust_on_route(n, p, q, ops, answers);
    for (int i = 0; i < count; i++) printf("%lld\n", answers[i]);
    return 0;
}
