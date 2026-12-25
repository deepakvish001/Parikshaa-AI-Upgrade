#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long d; int s; } Item;
static Item heap_[400005];
static int heap_size;

static void push_item(long long d, int s) {
    int i = heap_size++;
    while (i && heap_[(i - 1) / 2].d > d) {
        heap_[i] = heap_[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap_[i].d = d;
    heap_[i].s = s;
}

static Item pop_item(void) {
    Item top = heap_[0], last = heap_[--heap_size];
    int i = 0;
    while (2 * i + 1 < heap_size) {
        int c = 2 * i + 1;
        if (c + 1 < heap_size && heap_[c + 1].d < heap_[c].d) c++;
        if (heap_[c].d >= last.d) break;
        heap_[i] = heap_[c];
        i = c;
    }
    heap_[i] = last;
    return top;
}

static int cmp_key(const void* x, const void* y) {
    long long p = *(const long long*)x, q = *(const long long*)y;
    return (p > q) - (p < q);
}

static long long keys[80005], weight[320005], dist_[80005];
static int head_[80005], nxt[320005], to_[320005], edges_used, state_count;

static int state_of(long long key) {
    int lo = 0, hi = state_count - 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (keys[mid] < key) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

static void add_edge(int a, int b, long long w) {
    to_[edges_used] = b;
    weight[edges_used] = w;
    nxt[edges_used] = head_[a];
    head_[a] = edges_used++;
}

/* Cable i joins u[i] and v[i] with delay w[i] and level g[i]. Return the smallest total units, or -1. */
long long cheapest_call(int n, int m, const int* u, const int* v, const int* w, const int* g) {
    if (n == 1) return 0;
    int k = 0;
    for (int i = 0; i < m; i++) {
        keys[k++] = ((long long)u[i] << 30) + g[i];
        keys[k++] = ((long long)v[i] << 30) + g[i];
    }
    qsort(keys, k, sizeof(long long), cmp_key);
    state_count = 0;
    for (int i = 0; i < k; i++)
        if (state_count == 0 || keys[state_count - 1] != keys[i]) keys[state_count++] = keys[i];
    k = state_count;
    for (int i = 0; i < k; i++) head_[i] = -1, dist_[i] = -1;
    for (int i = 0; i < m; i++) {
        int a = state_of(((long long)u[i] << 30) + g[i]), b = state_of(((long long)v[i] << 30) + g[i]);
        add_edge(a, b, w[i]);
        add_edge(b, a, w[i]);
    }
    for (int i = 0; i + 1 < k; i++)
        if (keys[i] >> 30 == keys[i + 1] >> 30) {
            add_edge(i, i + 1, keys[i + 1] - keys[i]);
            add_edge(i + 1, i, 0);
        }
    if (k == 0 || keys[0] >> 30 != 1) return -1;
    push_item(keys[0] - (1LL << 30), 0);
    while (heap_size) {
        Item top = pop_item();
        if (dist_[top.s] >= 0) continue;
        dist_[top.s] = top.d;
        if (keys[top.s] >> 30 == n) return top.d;
        for (int e = head_[top.s]; e >= 0; e = nxt[e])
            if (dist_[to_[e]] < 0) push_item(top.d + weight[e], to_[e]);
    }
    return -1;
}

static int eu[25005], ev[25005], ew[25005], eg[25005];

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) if (scanf("%d %d %d %d", &eu[i], &ev[i], &ew[i], &eg[i]) != 4) return 0;
    printf("%lld\n", cheapest_call(n, m, eu, ev, ew, eg));
    return 0;
}
