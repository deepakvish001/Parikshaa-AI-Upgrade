#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long time;
    int x;
} Item;

static void push_item(Item* h, int* n, long long time, int x) {
    int i = (*n)++;
    while (i > 0 && h[(i - 1) / 2].time > time) {
        h[i] = h[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h[i].time = time;
    h[i].x = x;
}

static Item pop_item(Item* h, int* n) {
    Item top = h[0], last = h[--(*n)];
    int i = 0;
    while (2 * i + 1 < *n) {
        int s = 2 * i + 1;
        if (s + 1 < *n && h[s + 1].time < h[s].time) s++;
        if (h[s].time >= last.time) break;
        h[i] = h[s];
        i = s;
    }
    h[i] = last;
    return top;
}

/* Returns the earliest arrival second at junction n, or -1. */
long long earliest_arrival(int n, int m, const int* u, const int* v, const int* len, const int* g, const int* r) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc(2 * m * sizeof(int));
    int* to = (int*)malloc(2 * m * sizeof(int));
    long long* best = (long long*)malloc((n + 1) * sizeof(long long));
    Item* heap = (Item*)malloc((2 * m + 2) * sizeof(Item));
    long long answer = -1;
    int size = 0;
    for (int i = 0; i <= n; i++) {
        head[i] = -1;
        best[i] = -1;
    }
    for (int e = 0; e < 2 * m; e++) {
        int i = e / 2;
        int from = e % 2 ? v[i] : u[i];
        to[e] = e % 2 ? u[i] : v[i];
        next[e] = head[from];
        head[from] = e;
    }
    best[1] = 0;
    push_item(heap, &size, 0, 1);
    while (size > 0) {
        Item top = pop_item(heap, &size);
        if (top.time > best[top.x]) continue;
        if (top.x == n) {
            answer = top.time;
            break;
        }
        for (int e = head[top.x]; e >= 0; e = next[e]) {
            int i = e / 2, y = to[e];
            long long cycle = g[i] + r[i];
            long long wait = top.time % cycle;
            long long start = wait < g[i] ? top.time : top.time + cycle - wait;
            if (best[y] < 0 || start + len[i] < best[y]) {
                best[y] = start + len[i];
                push_item(heap, &size, best[y], y);
            }
        }
    }
    free(head);
    free(next);
    free(to);
    free(best);
    free(heap);
    return answer;
}

int main(void) {
    int n, m;
    static int u[30005], v[30005], len[30005], g[30005], r[30005];
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %d %d %d", &u[i], &v[i], &len[i], &g[i], &r[i]);
    printf("%lld\n", earliest_arrival(n, m, u, v, len, g, r));
    return 0;
}
