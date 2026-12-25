#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int u, v, c; } Link;
typedef struct { int a, sizeA, b, sizeB, c; } Join;
typedef struct { int lo, hi, sign, next; } Event;
static int findRoot(int* root, int x) {
    while (root[x] != x) { root[x] = root[root[x]]; x = root[x]; }
    return x;
}
static int strongest(const void* p, const void* q) { return ((const Link*)q)->c - ((const Link*)p)->c; }
/* books[i] for library i = 1..n; raw holds the n-1 routes. Returns the number of pairs. */
long long exchange_pairs(int n, const int* books, int (*raw)[3]) {
    const int top = 100000;
    int* root = (int*)malloc((n + 1) * sizeof(int));
    int* size = (int*)malloc((n + 1) * sizeof(int));
    int* tail = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) { root[i] = tail[i] = i; size[i] = 1; }
    Link* links = (Link*)malloc(n * sizeof(Link));
    for (int j = 0; j < n - 1; j++) { links[j].u = raw[j][0]; links[j].v = raw[j][1]; links[j].c = raw[j][2]; }
    qsort(links, n - 1, sizeof(Link), strongest);
    Join* joins = (Join*)malloc(n * sizeof(Join));
    long long count = 0;
    for (int j = 0; j < n - 1; j++) {
        int a = findRoot(root, links[j].u), b = findRoot(root, links[j].v);
        if (size[a] < size[b]) { int t = a; a = b; b = t; }
        joins[j].a = a; joins[j].sizeA = size[a]; joins[j].b = b; joins[j].sizeB = size[b]; joins[j].c = links[j].c;
        count += 2 * size[b];
        nxt[tail[a]] = b;
        tail[a] = tail[b];
        root[b] = a;
        size[a] += size[b];
    }
    int* order = (int*)malloc(n * sizeof(int));
    int* pos = (int*)malloc((n + 1) * sizeof(int));
    for (int x = findRoot(root, 1), k = 0; x; x = nxt[x], k++) { pos[x] = k; order[k] = x; }
    int* head = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    Event* events = (Event*)malloc((count + 1) * sizeof(Event));
    int made = 0;
    for (int j = 0; j < n - 1; j++) {
        int from = pos[joins[j].a], to = from + joins[j].sizeA;
        for (int k = pos[joins[j].b]; k < pos[joins[j].b] + joins[j].sizeB; k++) {
            int lo = books[order[k]] - joins[j].c, hi = books[order[k]] + joins[j].c;
            for (int side = 0; side < 2; side++) {
                int at = side == 0 ? to : from;
                events[made].lo = lo < 1 ? 1 : lo;
                events[made].hi = hi > top ? top : hi;
                events[made].sign = side == 0 ? 1 : -1;
                events[made].next = head[at];
                head[at] = made++;
            }
        }
    }
    int* tree = (int*)calloc(top + 1, sizeof(int));
    long long total = 0;
    for (int length = 0; length <= n; length++) {
        if (length > 0)
            for (int v = books[order[length - 1]]; v <= top; v += v & -v) tree[v]++;
        for (int ev = head[length]; ev >= 0; ev = events[ev].next) {
            int fit = 0;
            for (int v = events[ev].hi; v > 0; v &= v - 1) fit += tree[v];
            for (int v = events[ev].lo - 1; v > 0; v &= v - 1) fit -= tree[v];
            total += events[ev].sign * fit;
        }
    }
    free(root); free(size); free(tail); free(nxt); free(links); free(joins);
    free(order); free(pos); free(head); free(events); free(tree);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* books = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &books[i]);
    int (*raw)[3] = malloc(n * sizeof *raw);
    for (int j = 0; j < n - 1; j++) scanf("%d %d %d", &raw[j][0], &raw[j][1], &raw[j][2]);
    printf("%lld\n", exchange_pairs(n, books, raw));
    return 0;
}
