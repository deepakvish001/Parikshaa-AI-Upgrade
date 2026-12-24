#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long d;
    int s;
} Item;

static Item heap[200000];
static int heap_size = 0;

static void push(long long d, int s) {
    int i = heap_size++;
    while (i > 0 && heap[(i - 1) / 2].d > d) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i] = (Item){d, s};
}

static Item pop(void) {
    Item top = heap[0], last = heap[--heap_size];
    int i = 0;
    while (2 * i + 1 < heap_size) {
        int c = 2 * i + 1;
        if (c + 1 < heap_size && heap[c + 1].d < heap[c].d) c++;
        if (heap[c].d >= last.d) break;
        heap[i] = heap[c];
        i = c;
    }
    heap[i] = last;
    return top;
}

static int head[30000], nxt[60000], to[60000], cost[60000];
static long long best[60000];

void even_delays(int n, int m, const int* lu, const int* lv, const int* lw, long long* answer) {
    for (int i = 0; i < n; i++) head[i] = -1;
    int count_edges = 0;
    for (int i = 0; i < m; i++) {
        int u = lu[i] - 1, v = lv[i] - 1;
        to[count_edges] = v;
        cost[count_edges] = lw[i];
        nxt[count_edges] = head[u];
        head[u] = count_edges++;
        to[count_edges] = u;
        cost[count_edges] = lw[i];
        nxt[count_edges] = head[v];
        head[v] = count_edges++;
    }
    long long big = 1000000000000000000LL;
    for (int i = 0; i < 2 * n; i++) best[i] = big;
    best[0] = 0;
    push(0, 0);
    while (heap_size > 0) {
        Item top = pop();
        if (top.d > best[top.s]) continue;
        int u = top.s / 2, odd = top.s % 2;
        for (int e = head[u]; e >= 0; e = nxt[e]) {
            int t = 2 * to[e] + 1 - odd;
            if (top.d + cost[e] < best[t]) {
                best[t] = top.d + cost[e];
                push(best[t], t);
            }
        }
    }
    for (int i = 0; i < n; i++) answer[i] = best[2 * i] < big ? best[2 * i] : -1;
}

int main(void) {
    static int lu[30000], lv[30000], lw[30000];
    static long long answer[30000];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %d", &lu[i], &lv[i], &lw[i]);
    even_delays(n, m, lu, lv, lw, answer);
    for (int i = 0; i < n; i++) printf("%lld%c", answer[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
