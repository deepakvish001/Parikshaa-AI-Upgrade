#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define BIG 1000000000000000000LL
typedef struct { int node; long long m, b; } Undo;
typedef struct { long long *ms, *bs; Undo* log; int top, room; } Tree;

static long long* xs;
static int size;

static void tree_init(Tree* t) {
    t->ms = calloc(4 * size, sizeof *t->ms);
    t->bs = malloc(4 * size * sizeof *t->bs);
    for (int i = 0; i < 4 * size; i++) t->bs[i] = BIG;
    t->room = 16;
    t->top = 0;
    t->log = malloc(t->room * sizeof *t->log);
}

static void insert(Tree* t, long long m, long long b) {
    int node = 1, lo = 0, hi = size - 1;
    while (1) {
        int mid = (lo + hi) / 2;
        if (m * xs[mid] + b < t->ms[node] * xs[mid] + t->bs[node]) {
            if (t->top == t->room) {
                t->room *= 2;
                t->log = realloc(t->log, t->room * sizeof *t->log);
            }
            t->log[t->top].node = node;
            t->log[t->top].m = t->ms[node];
            t->log[t->top].b = t->bs[node];
            t->top++;
            long long s = m; m = t->ms[node]; t->ms[node] = s;
            s = b; b = t->bs[node]; t->bs[node] = s;
        }
        if (lo == hi) return;
        if (m * xs[lo] + b < t->ms[node] * xs[lo] + t->bs[node]) {
            node = 2 * node;
            hi = mid;
        } else {
            node = 2 * node + 1;
            lo = mid + 1;
        }
    }
}

static void undo(Tree* t, int length) {
    while (t->top > length) {
        Undo u = t->log[--t->top];
        t->ms[u.node] = u.m;
        t->bs[u.node] = u.b;
    }
}

static long long ask(const Tree* t, long long x) {
    long long best = BIG;
    int node = 1, lo = 0, hi = size - 1;
    while (1) {
        long long value = t->ms[node] * x + t->bs[node];
        if (value < best) best = value;
        if (lo == hi) return best;
        int mid = (lo + hi) / 2;
        if (x <= xs[mid]) {
            node = 2 * node;
            hi = mid;
        } else {
            node = 2 * node + 1;
            lo = mid + 1;
        }
    }
}

static int by_value(const void* a, const void* b) {
    long long u = *(const long long*)a, v = *(const long long*)b;
    return (u > v) - (u < v);
}

long long cheapest_tow(int n, int w, const long long* fee, const long long* rate, const long long* load) {
    xs = malloc(n * sizeof *xs);
    for (int i = 0; i < n; i++) xs[i] = load[i];
    qsort(xs, n, sizeof *xs, by_value);
    size = 0;
    for (int i = 0; i < n; i++)
        if (size == 0 || xs[i] != xs[size - 1]) xs[size++] = xs[i];
    Tree older, newer;
    tree_init(&older);
    tree_init(&newer);
    long long* base = malloc(n * sizeof *base);
    int* mark = malloc(n * sizeof *mark);
    int first = 0, split = 0;
    long long dp = 0;
    for (int i = 1; i < n; i++) {
        base[i - 1] = dp + fee[i - 1];
        insert(&newer, rate[i - 1], base[i - 1]);
        while (first < i - w) {
            if (first == split) {
                for (int j = i - 1; j >= first; j--) {
                    mark[j] = older.top;
                    insert(&older, rate[j], base[j]);
                }
                split = i;
                undo(&newer, 0);
            }
            undo(&older, mark[first]);
            first++;
        }
        long long a = ask(&older, load[i]), b = ask(&newer, load[i]);
        dp = a < b ? a : b;
    }
    free(xs); free(base); free(mark);
    free(older.ms); free(older.bs); free(older.log);
    free(newer.ms); free(newer.bs); free(newer.log);
    return dp;
}

int main(void) {
    int n, w;
    if (scanf("%d %d", &n, &w) != 2) return 0;
    long long* fee = malloc(n * sizeof *fee);
    long long* rate = malloc(n * sizeof *rate);
    long long* load = malloc(n * sizeof *load);
    for (int i = 0; i < n; i++) scanf("%lld", &fee[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &rate[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &load[i]);
    printf("%lld\n", cheapest_tow(n, w, fee, rate, load));
    return 0;
}
