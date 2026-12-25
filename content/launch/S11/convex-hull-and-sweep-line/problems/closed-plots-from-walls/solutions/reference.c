#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* A set of small numbers that knows ranks: a Fenwick tree with one flag a number. */
typedef struct {
    int m, size, high;
    int* tree;
    char* has;
} Ranked;

static Ranked make_set(int m) {
    Ranked s = {m, 0, 1, calloc(m + 1, sizeof(int)), calloc(m + 1, 1)};
    while (s.high * 2 <= m) s.high *= 2;
    return s;
}

static void put(Ranked* s, int i, int on) {
    if (s->has[i] == on) return;
    s->has[i] = on;
    int step = on ? 1 : -1;
    s->size += step;
    for (int at = i + 1; at <= s->m; at += at & -at) s->tree[at] += step;
}

static int rank_of(const Ranked* s, int i) {
    int total = 0;
    for (int at = i; at > 0; at -= at & -at) total += s->tree[at];
    return total;
}

static int kth(const Ranked* s, int k) {
    int at = 0;
    for (int step = s->high; step > 0; step /= 2)
        if (at + step <= s->m && s->tree[at + step] <= k) {
            at += step;
            k -= s->tree[at];
        }
    return at;
}

static int* parent;
static long long unions;

static int root(int a) {
    while (parent[a] != a) a = parent[a] = parent[parent[a]];
    return a;
}

static void join(int a, int b) {
    a = root(a);
    b = root(b);
    if (a != b) {
        parent[a] = b;
        unions++;
    }
}

typedef struct {
    long long x;
    int kind, i;
} Event;

static int by_place(const void* u, const void* v) {
    const Event* a = u;
    const Event* b = v;
    if (a->x != b->x) return a->x < b->x ? -1 : 1;
    return a->kind - b->kind;
}

static int by_value(const void* u, const void* v) {
    long long a = *(const long long*)u, b = *(const long long*)v;
    return (a > b) - (a < b);
}

static int below(const long long* levels, int m, long long v) {
    int lo = 0, hi = m;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (levels[mid] < v) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

long long closed_plots(int n, const long long* x1, const long long* y1, const long long* x2, const long long* y2) {
    Event* events = malloc(2 * n * sizeof(Event));
    long long* levels = malloc(n * sizeof(long long));
    int total = 0, flat = 0, m = 0;
    for (int i = 0; i < n; i++) {
        if (y1[i] == y2[i]) {
            events[total++] = (Event){x1[i] < x2[i] ? x1[i] : x2[i], 0, i};
            events[total++] = (Event){x1[i] < x2[i] ? x2[i] : x1[i], 2, i};
            levels[flat++] = y1[i];
        } else {
            events[total++] = (Event){x1[i], 1, i};
        }
    }
    qsort(events, total, sizeof(Event), by_place);
    qsort(levels, flat, sizeof(long long), by_value);
    for (int i = 0; i < flat; i++)
        if (m == 0 || levels[m - 1] != levels[i]) levels[m++] = levels[i];
    Ranked active = make_set(m), loose = make_set(m);
    int* owner = calloc(m + 1, sizeof(int));
    parent = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) parent[i] = i;
    unions = 0;
    long long meetings = 0;
    for (int t = 0; t < total; t++) {
        int kind = events[t].kind, i = events[t].i;
        if (kind != 1) {
            int y = below(levels, m, y1[i]);
            int at = rank_of(&active, y);
            if (kind == 0) {
                owner[y] = i;
                put(&active, y, 1);
                put(&loose, y, 1);
                if (at) put(&loose, kth(&active, at - 1), 1);
            } else {
                put(&active, y, 0);
                if (loose.has[y]) {
                    put(&loose, y, 0);
                    if (at) put(&loose, kth(&active, at - 1), 1);
                }
            }
        } else {
            long long low = y1[i] < y2[i] ? y1[i] : y2[i];
            long long top = y1[i] < y2[i] ? y2[i] : y1[i];
            int lo = rank_of(&active, below(levels, m, low));
            int hi = rank_of(&active, below(levels, m, top + 1));
            if (hi > lo) {
                meetings += hi - lo;
                int first = kth(&active, lo), last = kth(&active, hi - 1);
                join(i, owner[first]);
                int k = rank_of(&loose, first);
                while (k < loose.size) {
                    int y = kth(&loose, k);
                    if (y >= last) break;
                    join(owner[y], owner[kth(&active, rank_of(&active, y) + 1)]);
                    put(&loose, y, 0);
                }
            }
        }
    }
    free(events);
    free(levels);
    free(owner);
    free(parent);
    return meetings - unions;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* x1 = malloc(n * sizeof(long long));
    long long* y1 = malloc(n * sizeof(long long));
    long long* x2 = malloc(n * sizeof(long long));
    long long* y2 = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld %lld %lld", &x1[i], &y1[i], &x2[i], &y2[i]);
    printf("%lld\n", closed_plots(n, x1, y1, x2, y2));
    return 0;
}
