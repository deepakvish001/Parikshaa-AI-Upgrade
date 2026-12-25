#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define NONE 1000000000000000000LL

typedef struct {
    int half;
    double ratio;
    long long cost;
} Spoke;

typedef struct {
    long long first, second, pair;
} Best;

static Spoke spoke(long long x, long long y, long long cost) {
    Spoke s;
    s.half = y > 0 || (y == 0 && x > 0) ? 0 : 1;
    s.ratio = y == 0 ? -1e300 : -(double)x / (double)y + 0.0;
    s.cost = cost;
    return s;
}

static int by_angle(const void* a, const void* b) {
    const Spoke* p = (const Spoke*)a;
    const Spoke* q = (const Spoke*)b;
    if (p->half != q->half) return p->half - q->half;
    return (p->ratio > q->ratio) - (p->ratio < q->ratio);
}

static long long lower(long long a, long long b) { return a < b ? a : b; }

static Best combine(Best a, Best b) {
    Best c = {lower(a.first, b.first), lower(a.second, b.second), lower(lower(a.pair, b.pair), a.first + b.second)};
    return c;
}

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}
long long cheapest_anchors(int n, const long long* xs, const long long* ys, const long long* costs) {
    Spoke* spokes = (Spoke*)malloc(2 * n * sizeof(Spoke));
    for (int i = 0; i < n; i++) {
        spokes[2 * i] = spoke(xs[i], ys[i], costs[i]);
        spokes[2 * i + 1] = spoke(-xs[i], -ys[i], NONE);
    }
    qsort(spokes, 2 * n, sizeof(Spoke), by_angle);
    long long* cost = (long long*)malloc(2 * n * sizeof(long long));
    int m = 0;
    for (int i = 0; i < 2 * n; i++) {
        if (i == 0 || by_angle(&spokes[i - 1], &spokes[i]) != 0) cost[m++] = spokes[i].cost;
        else cost[m - 1] = lower(cost[m - 1], spokes[i].cost);
    }
    int half = m / 2, size = 1;
    while (size < 2 * m) size *= 2;
    Best empty = {NONE, NONE, NONE};
    Best* tree = (Best*)malloc(2 * size * sizeof(Best));
    for (int k = 0; k < 2 * size; k++) tree[k] = empty;
    for (int k = 0; k < 2 * m; k++) {
        tree[size + k].first = cost[k % m];
        tree[size + k].second = cost[(k + half) % m];
    }
    for (int node = size - 1; node > 0; node--) tree[node] = combine(tree[2 * node], tree[2 * node + 1]);
    long long best = NONE;
    for (int a = 0; a < m; a++) {
        if (cost[a] == NONE) continue;
        int start = (a + half) % m;
        int low = start + 1 + size, high = start + half + size;
        Best left = empty, right = empty;
        for (; low < high; low /= 2, high /= 2) {
            if (low & 1) left = combine(left, tree[low++]);
            if (high & 1) right = combine(tree[--high], right);
        }
        best = lower(best, cost[a] + combine(left, right).pair);
    }
    long long* lines = (long long*)malloc((half + 1) * sizeof(long long));
    int count = 0;
    for (int k = 0; k < half; k++)
        if (cost[k] < NONE && cost[k + half] < NONE) lines[count++] = cost[k] + cost[k + half];
    qsort(lines, count, sizeof(long long), by_value);
    if (count > 1) best = lower(best, lines[0] + lines[1]);
    free(spokes);
    free(cost);
    free(tree);
    free(lines);
    return best < NONE ? best : -1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* xs = (long long*)malloc(n * sizeof(long long));
    long long* ys = (long long*)malloc(n * sizeof(long long));
    long long* costs = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld %lld", &xs[i], &ys[i], &costs[i]);
    printf("%lld\n", cheapest_anchors(n, xs, ys, costs));
    free(xs);
    free(ys);
    free(costs);
    return 0;
}
