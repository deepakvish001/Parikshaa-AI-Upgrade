#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int d, a, b; } Pair;

static int depth[20005], place[20005], node_at[20005], low[16][20005];
static Pair table[16][20005];

static int hops(int a, int b) {
    if (a == b) return 0;
    int x = place[a], y = place[b];
    if (x > y) { int t = x; x = y; y = t; }
    int k = 31 - __builtin_clz(y - x);
    int first = low[k][x + 1], second = low[k][y - (1 << k) + 1];
    return depth[a] + depth[b] - 2 * depth[node_at[first < second ? first : second]];
}

static Pair join(Pair one, Pair two) {
    Pair best = one.d >= two.d ? one : two;
    int left[2] = {one.a, one.b}, right[2] = {two.a, two.b};
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 2; j++) {
            int d = hops(left[i], right[j]);
            if (d > best.d) { best.d = d; best.a = left[i]; best.b = right[j]; }
        }
    return best;
}

static Pair block(int l, int r) {
    int k = 31 - __builtin_clz(r - l + 1);
    return join(table[k][l - 1], table[k][r - (1 << k)]);
}

static int without(int l, int r, int off) {
    if (off == l) return block(off + 1, r).d;
    if (off == r) return block(l, off - 1).d;
    return join(block(l, off - 1), block(off + 1, r)).d;
}

/* tests holds q rows of l, r. Writes the smallest spread of each test into answers. */
void reach_after_one_off(int n, const int* parent, int q, int tests[][2], int* answers) {
    static int size[20005], room[20005];
    for (int i = 1; i <= n; i++) size[i] = 1;
    depth[1] = 0;
    place[1] = 0;
    room[1] = 1;
    node_at[0] = 1;
    low[0][0] = 0;
    for (int i = 2; i <= n; i++) depth[i] = depth[parent[i]] + 1;
    for (int i = n; i >= 2; i--) size[parent[i]] += size[i];
    for (int i = 2; i <= n; i++) {
        int p = parent[i];
        place[i] = room[p];
        room[p] += size[i];
        room[i] = place[i] + 1;
        node_at[place[i]] = i;
        low[0][place[i]] = place[p];
    }
    for (int k = 1; (1 << k) <= n; k++)
        for (int i = 0; i + (1 << k) <= n; i++) {
            int a = low[k - 1][i], b = low[k - 1][i + (1 << (k - 1))];
            low[k][i] = a < b ? a : b;
        }
    for (int i = 0; i < n; i++) { table[0][i].d = 0; table[0][i].a = table[0][i].b = i + 1; }
    for (int k = 1; (1 << k) <= n; k++)
        for (int i = 0; i + (1 << k) <= n; i++) table[k][i] = join(table[k - 1][i], table[k - 1][i + (1 << (k - 1))]);
    for (int i = 0; i < q; i++) {
        int l = tests[i][0], r = tests[i][1];
        Pair whole = block(l, r);
        int first = without(l, r, whole.a), second = without(l, r, whole.b);
        answers[i] = first < second ? first : second;
    }
}

int main(void) {
    static int parent[20005], tests[20005][2], answers[20005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &tests[i][0], &tests[i][1]);
    reach_after_one_off(n, parent, q, tests, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    return 0;
}
