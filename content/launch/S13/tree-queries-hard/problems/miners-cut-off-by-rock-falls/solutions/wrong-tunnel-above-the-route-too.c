#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOST 60005
static int caves;
static const int* up;  // where a cave was dug from
static int heavy[MOST], top[MOST], pos[MOST], stop[MOST];  // of a cave: the next cave of its chain, the head of its chain, its place; of a head: the last place of its chain
static int share[MOST];  // Fenwick tree: a cave and what its open side lines bring to it
static int cuts[MOST];  // Fenwick tree: the places where blocked and open tunnels change; the tunnel above a cave has the place of the cave
static int given[MOST];  // of a head: what its line brings to the cave above it

void add(int* tree, int i, int s) {
    for (; i <= caves + 1; i += i & -i) tree[i] += s;
}

int sum(const int* tree, int i) {
    int s = 0;
    for (; i > 0; i &= i - 1) s += tree[i];
    return s;
}

/* The place of cut number k. An odd cut begins blocked tunnels, an even one open tunnels. */
int cut_place(int k) {
    int i = 0;
    for (int step = 1 << 16; step > 0; step >>= 1) {
        if (i + step <= caves + 1 && cuts[i + step] < k) {
            i += step;
            k -= cuts[i];
        }
    }
    return i + 1;
}

/* The miners of the open piece of the chain of h that begins at place i. */
int piece(int i, int h) {
    int k = sum(cuts, i + 1), j = i;
    if (k % 2 == 0) {
        j = cut_place(k + 1) - 1;
        if (j > stop[h]) j = stop[h];
    }
    return sum(share, j) - sum(share, i - 1);
}

int refresh(int h) {
    int now = sum(cuts, pos[h]) % 2 == 1 ? 0 : piece(pos[h], h);
    int change = now - given[h];
    if (change == 0) return 0;
    given[h] = now;
    add(share, pos[up[h]], change);
    return 1;
}

/* The tunnels at the places i..j become blocked (rock = 1) or open (rock = 0). */
void paint(int i, int j, int rock) {
    int before = sum(cuts, i - 1), after = sum(cuts, j + 1);
    for (int k = before; k < after; k++) add(cuts, cut_place(before + 1), -1);
    if (before % 2 != rock) add(cuts, i, 1);
    if (after % 2 != rock) add(cuts, j + 1, 1);
}

void route(int u, int v, int rock) {
    while (top[u] != top[v]) {
        if (top[u] < top[v]) {
            int other = u;
            u = v;
            v = other;
        }
        int h = top[u];
        paint(pos[h], pos[u], rock);
        refresh(h);
        u = up[h];
    }
    int i = pos[u] < pos[v] ? pos[u] : pos[v], j = pos[u] + pos[v] - i;
    if (i < j) paint(i > 1 ? i : 2, j, rock);
    int h = top[u];
    while (h != 1 && refresh(h)) h = top[up[h]];
}

int reach(int x) {
    while (1) {
        int h = top[x], k = sum(cuts, pos[x]);
        if (k % 2 == 1) return piece(pos[x], h);
        int i = cut_place(k) - 1;  // the last blocked tunnel above x in this order
        if (i >= pos[h]) return piece(i, h);
        x = up[h];
    }
}

// p[i] is the cave from which cave i was dug. ops[i] is {1, u, v}, {2, u, v} or {3, v, 0}.
// Writes the answers in order and returns how many there are.
int miners_together(int n, const int* p, int q, int (*ops)[3], int* answers) {
    caves = n;
    up = p;
    for (int v = 1; v <= n; v++) given[v] = 1;
    for (int v = n; v > 1; v--) given[p[v]] += given[v];
    for (int v = 2; v <= n; v++) {
        if (heavy[p[v]] == 0 || given[v] > given[heavy[p[v]]]) heavy[p[v]] = v;
    }
    int places = 0, count = 0;
    for (int h = 1; h <= n; h++) {
        if (top[h] != 0) continue;
        for (int v = h; v != 0; v = heavy[v]) {
            top[v] = h;
            pos[v] = ++places;
            add(share, places, given[v] - given[heavy[v]]);
        }
        stop[h] = places;
    }
    add(cuts, 1, 1);
    add(cuts, 2, 1);
    add(cuts, n + 1, 1);
    for (int t = 0; t < q; t++) {
        if (ops[t][0] == 3) {
            answers[count++] = reach(ops[t][1]);
        } else {
            route(ops[t][1], ops[t][2], ops[t][0] == 1);
        }
    }
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &p[i]);
    int (*ops)[3] = calloc(q, sizeof(*ops));
    for (int i = 0; i < q; i++) {
        scanf("%d %d", &ops[i][0], &ops[i][1]);
        if (ops[i][0] != 3) scanf("%d", &ops[i][2]);
    }
    int* answers = (int*)calloc(q, sizeof(int));
    int count = miners_together(n, p, q, ops, answers);
    for (int i = 0; i < count; i++) printf("%d\n", answers[i]);
    return 0;
}
