#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long cost; int state; } Item;
static Item heap[200000];
static int used = 0;
static void push(long long cost, int state) {
    int i = used++;
    while (i > 0 && heap[(i - 1) / 2].cost > cost) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i].cost = cost;
    heap[i].state = state;
}
static Item pop(void) {
    Item top = heap[0], last = heap[--used];
    int i = 0;
    while (2 * i + 1 < used) {
        int c = 2 * i + 1;
        if (c + 1 < used && heap[c + 1].cost < heap[c].cost) c++;
        if (heap[c].cost >= last.cost) break;
        heap[i] = heap[c];
        i = c;
    }
    heap[i] = last;
    return top;
}

long long cheapest_trip(int n, int m, int D, const int* a, const int* b, const int* f) {
    static int head[20001], next[70000], to[70000], fare[70000];
    static long long best[40002];
    int edges = 0;
    for (int i = 1; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        to[edges] = b[i];
        fare[edges] = f[i];
        next[edges] = head[a[i]];
        head[a[i]] = edges++;
        to[edges] = a[i];
        fare[edges] = f[i];
        next[edges] = head[b[i]];
        head[b[i]] = edges++;
    }
    for (int i = 0; i < 2 * n + 2; i++) best[i] = 1000000000000000000LL;
    best[2] = 0;
    push(0, 2);
    while (used > 0) {
        Item top = pop();
        if (top.cost > best[top.state]) continue;
        int stop = top.state / 2, odd = top.state % 2;
        if (stop == n) return top.cost;
        for (int e = head[stop]; e >= 0; e = next[e]) {
            long long add = fare[e];
            if (odd) add = fare[e] > D ? fare[e] - D : 0;
            int nxt = 2 * to[e] + 1 - odd;
            if (top.cost + add < best[nxt]) {
                best[nxt] = top.cost + add;
                push(best[nxt], nxt);
            }
        }
    }
    return -1;
}

int main(void) {
    static int a[35000], b[35000], f[35000];
    int n, m, D;
    if (scanf("%d %d %d", &n, &m, &D) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %d", &a[i], &b[i], &f[i]);
    printf("%lld\n", cheapest_trip(n, m, D, a, b, f));
    return 0;
}
