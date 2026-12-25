#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Road j joins u[j] and v[j] with toll w[j]. Return the smallest amount from 1 to n, or -1. */
typedef struct { long long d; int at; } Item;
static void push_item(Item* h, int* size, long long d, int at) {
    int i = (*size)++;
    while (i > 0 && h[(i - 1) / 2].d > d) {
        h[i] = h[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h[i].d = d;
    h[i].at = at;
}
static Item pop_item(Item* h, int* size) {
    Item top = h[0], last = h[--(*size)];
    int i = 0;
    while (2 * i + 1 < *size) {
        int child = 2 * i + 1;
        if (child + 1 < *size && h[child + 1].d < h[child].d) child++;
        if (h[child].d >= last.d) break;
        h[i] = h[child];
        i = child;
    }
    h[i] = last;
    return top;
}
long long cheapest_trip(int n, int m, int K, const int* u, const int* v, const long long* w) {
    int* head = malloc((n + 1) * sizeof *head);
    int* next = malloc((2 * m + 1) * sizeof *next);
    int* to = malloc((2 * m + 1) * sizeof *to);
    long long* cost = malloc((2 * m + 1) * sizeof *cost);
    long long* dist = malloc((n + 1) * sizeof *dist);
    Item* heap = malloc((2 * m + 2) * sizeof *heap);
    int arcs = 0;
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int j = 0; j < m; j++) {
        to[arcs] = v[j]; cost[arcs] = w[j]; next[arcs] = head[u[j]]; head[u[j]] = arcs++;
        to[arcs] = u[j]; cost[arcs] = w[j]; next[arcs] = head[v[j]]; head[v[j]] = arcs++;
    }
    long long best = -1;
    for (int j = -1; j < m; j++) {
        long long level = j < 0 ? 0 : w[j];
        for (int i = 0; i <= n; i++) dist[i] = -1;
        dist[1] = 0;
        int size = 0;
        push_item(heap, &size, 0, 1);
        while (size > 0) {
            Item top = pop_item(heap, &size);
            if (top.d > dist[top.at]) continue;
            if (top.at == n) break;
            for (int e = head[top.at]; e >= 0; e = next[e]) {
                long long step = top.d + (cost[e] > level ? cost[e] - level : 0);
                if (dist[to[e]] < 0 || step < dist[to[e]]) {
                    dist[to[e]] = step;
                    push_item(heap, &size, step, to[e]);
                }
            }
        }
        if (dist[n] < 0) { best = -1; break; }
        long long total = dist[n] + (long long)K * level;
        if (best < 0 || total < best) best = total;
    }
    free(head); free(next); free(to); free(cost); free(dist); free(heap);
    return best;
}

int main(void) {
    int n, m, K;
    if (scanf("%d %d %d", &n, &m, &K) != 3) return 0;
    int* u = malloc((m + 1) * sizeof *u);
    int* v = malloc((m + 1) * sizeof *v);
    long long* w = malloc((m + 1) * sizeof *w);
    for (int j = 0; j < m; j++) scanf("%d %d %lld", &u[j], &v[j], &w[j]);
    printf("%lld\n", cheapest_trip(n, m, K, u, v, w));
    free(u); free(v); free(w);
    return 0;
}
