#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long min(long long a, long long b) { return a < b ? a : b; }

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
static long long *total, *goDown, *goUp;  // of a block: coal added, the limit when it is crossed downwards, and upwards
static int *markA, *markC;  // numbers set on the whole block and not yet passed to its halves, or -1
static long long load, given;

void cover(int cell, int k, int a, int c) {
    total[cell] = (long long)k * a;
    goDown[cell] = c;
    goUp[cell] = c;
    markA[cell] = a;
    markC[cell] = c;
}

void push(int b, int x, int half) {
    if (markA[b + x] >= 0) {
        cover(b + 2 * x, half, markA[b + x], markC[b + x]);
        cover(b + 2 * x + 1, half, markA[b + x], markC[b + x]);
        markA[b + x] = -1;
    }
}

void paint(int b, int x, int lo, int hi, int i, int j, int a, int c) {
    if (i <= lo && hi <= j) {
        cover(b + x, hi - lo + 1, a, c);
        return;
    }
    int mid = (lo + hi) >> 1;
    push(b, x, mid - lo + 1);
    if (i <= mid) paint(b, 2 * x, lo, mid, i, j, a, c);
    if (j > mid) paint(b, 2 * x + 1, mid + 1, hi, i, j, a, c);
    int l = b + 2 * x, r = l + 1;
    total[b + x] = total[l] + total[r];
    goDown[b + x] = min(goDown[l] + total[r], goDown[r]);
    goUp[b + x] = min(goUp[r] + total[l], goUp[l]);
}

void ride(int b, int x, int lo, int hi, int i, int j, int up) {
    if (i <= lo && hi <= j) {
        load = min(load + total[b + x], up == 1 ? goUp[b + x] : goDown[b + x]);
        given += total[b + x];
        return;
    }
    int mid = (lo + hi) >> 1;
    push(b, x, mid - lo + 1);
    if (up == 1) {
        if (j > mid) ride(b, 2 * x + 1, mid + 1, hi, i, j, up);
        if (i <= mid) ride(b, 2 * x, lo, mid, i, j, up);
    } else {
        if (i <= mid) ride(b, 2 * x, lo, mid, i, j, up);
        if (j > mid) ride(b, 2 * x + 1, mid + 1, hi, i, j, up);
    }
}

// p[i] is the cave from which cave i was dug. ops[i] is one line: {1, u, v, a, c} or {2, u, v, x}.
// Return the answers of the lines of kind 2, in order.
// Writes the answers and returns how many there are.
int coal_thrown(int n, const int* p, int q, int (*ops)[5], long long* answers) {
    int count = 0;
    int cells = cutIntoChains(n, p);
    total = (long long*)calloc(cells, sizeof(long long));
    goDown = (long long*)calloc(cells, sizeof(long long));
    for (int i = 0; i < cells; i++) goDown[i] = 1000000000000000;
    goUp = (long long*)calloc(cells, sizeof(long long));
    for (int i = 0; i < cells; i++) goUp[i] = 1000000000000000;
    markA = (int*)calloc(cells, sizeof(int));
    for (int i = 0; i < cells; i++) markA[i] = -1;
    markC = (int*)calloc(cells, sizeof(int));
    int* from = (int*)calloc(64, sizeof(int));  // the pieces of the way down: chain, first place, last place
    int* first = (int*)calloc(64, sizeof(int));
    int* last = (int*)calloc(64, sizeof(int));
    for (int t = 0; t < q; t++) {
        int kind = ops[t][0], u = ops[t][1], v = ops[t][2], downs = 0;
        int a = ops[t][3], c = ops[t][4];
        if (kind == 2) {
            load = a;
            given = 0;
        }
        while (1 == 1) {
            int h = top[u], g = top[v];
            if (h != g && h < g) {
                from[downs] = g;
                first[downs] = 0;
                last[downs++] = place[v];
                v = p[g];
                continue;
            }
            int i = h == g ? place[v] : 0;
            if (h == g && place[u] < place[v]) {
                from[downs] = h;
                first[downs] = place[u];
                last[downs++] = place[v];
                break;
            }
            if (kind == 1) paint(base[h], 1, 0, width[h] - 1, i, place[u], a, c);
            else ride(base[h], 1, 0, width[h] - 1, i, place[u], 1);
            if (h == g) break;
            u = p[h];
        }
        for (int d = downs - 1; d >= 0; d--) {
            int h = from[d];
            if (kind == 1) paint(base[h], 1, 0, width[h] - 1, first[d], last[d], a, c);
            else ride(base[h], 1, 0, width[h] - 1, first[d], last[d], 0);
        }
        if (kind == 1) continue;
        answers[count++] = a + given - load;
    }
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &p[i]);
    const int need[] = {0, 5, 4};  // how many numbers a line of each kind has
    int (*ops)[5] = calloc(q, sizeof(*ops));
    for (int i = 0; i < q; i++) {
        scanf("%d", &ops[i][0]);
        for (int j = 1; j < need[ops[i][0]]; j++) scanf("%d", &ops[i][j]);
    }
    long long* answers = (long long*)malloc(q * sizeof(long long));
    int count = coal_thrown(n, p, q, ops, answers);
    for (int i = 0; i < count; i++) printf("%lld\n", answers[i]);
    return 0;
}
