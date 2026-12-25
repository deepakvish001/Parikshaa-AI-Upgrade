#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int u, c, id; } Port;
typedef struct { long long d; int x; } Item;

static int by_place(const void* p, const void* q) {
    const Port* a = p;
    const Port* b = q;
    if (a->u != b->u) return a->u < b->u ? -1 : 1;
    return a->c < b->c ? -1 : a->c > b->c;
}

static int head[200005], nxt[800005], to[800005], edges;
static long long weight[800005];

static void add_edge(int x, int y, long long w) {
    to[edges] = y;
    weight[edges] = w;
    nxt[edges] = head[x];
    head[x] = edges++;
}

static Item heap[1000005];
static int heap_size;

static void push(long long d, int x) {
    int i = ++heap_size;
    while (i > 1 && heap[i / 2].d > d) {
        heap[i] = heap[i / 2];
        i /= 2;
    }
    heap[i].d = d;
    heap[i].x = x;
}

static Item pop(void) {
    Item top = heap[1], last = heap[heap_size--];
    int i = 1;
    while (2 * i <= heap_size) {
        int j = 2 * i;
        if (j < heap_size && heap[j + 1].d < heap[j].d) j++;
        if (heap[j].d >= last.d) break;
        heap[i] = heap[j];
        i = j;
    }
    heap[i] = last;
    return top;
}

/* link i joins u[i] and v[i] with time t[i] and channel c[i]. Returns the smallest time, or -1. */
long long fastest_signal(int n, int D, int a, int b, int s, int m, const int* u, const int* v, const int* t, const int* c) {
    if (n == 1) return 0;
    int total = 2 * m + 1;
    Port* raw = malloc(total * sizeof(Port));
    int* of = malloc(total * sizeof(int));
    for (int i = 0; i < m; i++) {
        raw[2 * i] = (Port){u[i], c[i], 2 * i};
        raw[2 * i + 1] = (Port){v[i], c[i], 2 * i + 1};
    }
    raw[2 * m] = (Port){1, s, 2 * m};
    qsort(raw, total, sizeof(Port), by_place);
    int count = 0;
    Port* ports = malloc(total * sizeof(Port));
    for (int i = 0; i < total; i++) {
        if (i == 0 || raw[i].u != raw[i - 1].u || raw[i].c != raw[i - 1].c) ports[count++] = raw[i];
        of[raw[i].id] = count - 1;
    }
    memset(head, -1, sizeof(head));
    for (int i = 0; i < m; i++) {
        add_edge(of[2 * i], of[2 * i + 1], t[i]);
        add_edge(of[2 * i + 1], of[2 * i], t[i]);
    }
    int first = 0;
    for (int x = 0; x < count; x++) {
        if (ports[x].u != ports[first].u) first = x;
        int y = x + 1 < count && ports[x + 1].u == ports[x].u ? x + 1 : first;
        long long gap = ((ports[y].c - ports[x].c) % D + D) % D;
        if (x != y) {
            add_edge(x, y, a * gap);
            add_edge(y, x, b * gap);
        }
    }
    long long* best = malloc(count * sizeof(long long));
    for (int x = 0; x < count; x++) best[x] = 0x7fffffffffffffffLL;
    int start = of[2 * m];
    best[start] = 0;
    push(0, start);
    while (heap_size) {
        Item top = pop();
        int x = top.x;
        if (top.d > best[x]) continue;
        if (ports[x].u == n) return top.d;
        for (int e = head[x]; e >= 0; e = nxt[e]) {
            int y = to[e];
            if (top.d + weight[e] < best[y]) {
                best[y] = top.d + weight[e];
                push(best[y], y);
            }
        }
    }
    return -1;
}

int main(void) {
    int n, m, D, a, b, s;
    if (scanf("%d %d %d %d %d %d", &n, &m, &D, &a, &b, &s) != 6) return 0;
    int* u = malloc((m + 1) * sizeof(int));
    int* v = malloc((m + 1) * sizeof(int));
    int* t = malloc((m + 1) * sizeof(int));
    int* c = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d %d", &u[i], &v[i], &t[i], &c[i]);
    printf("%lld\n", fastest_signal(n, D, a, b, s, m, u, v, t, c));
    return 0;
}
