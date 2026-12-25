#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long key; int day; } Change;

static int byPair(const void* a, const void* b) {
    const Change *x = (const Change*)a, *y = (const Change*)b;
    if (x->key != y->key) return x->key < y->key ? -1 : 1;
    return x->day - y->day;
}
static int *head, *nxt, *ea, *eb, stored;
static int *top, *members, *joined, used;
static long long *tag, *base;

static void cover(int node, int low, int high, int from, int to, int a, int b) {
    if (to <= low || high <= from) return;
    if (from <= low && high <= to) {
        ea[stored] = a;
        eb[stored] = b;
        nxt[stored] = head[node];
        head[node] = stored++;
        return;
    }
    int mid = (low + high) / 2;
    cover(2 * node, low, mid, from, to, a, b);
    cover(2 * node + 1, mid, high, from, to, a, b);
}

static int root(int x) {
    while (top[x] != x) x = top[x];
    return x;
}

static void walk(int node, int low, int high, const int* c) {
    int mark = used;
    for (int e = head[node]; e >= 0; e = nxt[e]) {
        int x = root(ea[e]), y = root(eb[e]);
        if (x == y) continue;
        if (members[x] < members[y]) {
            int t = x;
            x = y;
            y = t;
        }
        top[y] = x;
        members[x] += members[y];
        base[y] = tag[x];
        joined[used++] = y;
    }
    if (high - low == 1) {
        tag[root(1)] += c[low];
    } else {
        int mid = (low + high) / 2;
        walk(2 * node, low, mid, c);
        walk(2 * node + 1, mid, high, c);
    }
    while (used > mark) {
        int child = joined[--used];
        int parent = top[child];
        tag[child] += tag[parent] - base[child];
        members[parent] -= members[child];
        top[child] = child;
    }
}
/* day i changes the pair u[i], v[i] and brings c[i] sacks. Writes the n totals. */
void coal_sacks(int n, int q, const int* u, const int* v, const int* c, long long* total) {
    head = (int*)malloc(4 * q * sizeof(int));
    memset(head, -1, 4 * q * sizeof(int));
    int room = 40 * q + 10;
    nxt = (int*)malloc(room * sizeof(int));
    ea = (int*)malloc(room * sizeof(int));
    eb = (int*)malloc(room * sizeof(int));
    stored = used = 0;
    top = (int*)malloc((n + 1) * sizeof(int));
    members = (int*)malloc((n + 1) * sizeof(int));
    joined = (int*)malloc((n + 1) * sizeof(int));
    tag = (long long*)calloc(n + 1, sizeof(long long));
    base = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i <= n; i++) {
        top[i] = i;
        members[i] = 1;
    }
    Change* list = (Change*)malloc(q * sizeof(Change));
    for (int i = 0; i < q; i++) {
        int a = u[i] < v[i] ? u[i] : v[i], b = u[i] < v[i] ? v[i] : u[i];
        list[i].key = (long long)a * 100000 + b;
        list[i].day = i;
    }
    qsort(list, q, sizeof(Change), byPair);
    for (int i = 0; i < q;) {
        int paired = i + 1 < q && list[i + 1].key == list[i].key;
        int to = paired ? list[i + 1].day : q;
        cover(1, 0, q, list[i].day, to, (int)(list[i].key / 100000), (int)(list[i].key % 100000));
        i += paired ? 2 : 1;
    }
    walk(1, 0, q, c);
    for (int i = 0; i < n; i++) total[i] = tag[i + 1];
    free(head); free(nxt); free(ea); free(eb); free(top); free(members); free(joined); free(tag); free(base); free(list);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* u = (int*)malloc(q * sizeof(int));
    int* v = (int*)malloc(q * sizeof(int));
    int* c = (int*)malloc(q * sizeof(int));
    long long* total = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < q; i++) scanf("%d %d %d", &u[i], &v[i], &c[i]);
    coal_sacks(n, q, u, v, c, total);
    for (int i = 0; i < n; i++) printf("%lld%c", total[i], i == n - 1 ? '\n' : ' ');
    free(u); free(v); free(c); free(total);
    return 0;
}
