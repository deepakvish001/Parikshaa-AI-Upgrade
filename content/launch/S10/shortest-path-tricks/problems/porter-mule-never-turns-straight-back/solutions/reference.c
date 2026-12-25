#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long d; int key, came; } Item;
static Item heap_data[200000];
static int heap_len = 0;

static void heap_push(long long d, int key, int came) {
    int i = heap_len++;
    while (i > 0 && heap_data[(i - 1) / 2].d > d) {
        heap_data[i] = heap_data[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap_data[i].d = d;
    heap_data[i].key = key;
    heap_data[i].came = came;
}

static Item heap_pop(void) {
    Item top = heap_data[0], last = heap_data[--heap_len];
    int i = 0;
    while (2 * i + 1 < heap_len) {
        int c = 2 * i + 1;
        if (c + 1 < heap_len && heap_data[c + 1].d < heap_data[c].d) c++;
        if (heap_data[c].d >= last.d) break;
        heap_data[i] = heap_data[c];
        i = c;
    }
    heap_data[i] = last;
    return top;
}

/* path i is path[3*i .. 3*i+2] = u, v, w. Returns the fewest minutes, or -1. */
long long quickest_trip(int n, int temple, int m, const int* path) {
    static int head[30001], next_edge[60001], first[60004], done[60004];
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int e = 0; e < 2 * m; e++) {
        int from = path[3 * (e / 2) + (e % 2)];
        next_edge[e] = head[from];
        head[from] = e;
    }
    for (int i = 0; i < 2 * n + 2; i++) { first[i] = -2; done[i] = 0; }
    heap_push(0, 2 + (temple == 1), -1);
    while (heap_len > 0) {
        Item top = heap_pop();
        int key = top.key, came = top.came, at = key / 2, has = key % 2;
        if (done[key]) continue;
        if (first[key] == -2) {
            if (at == n && has) return top.d;
            first[key] = came;
            for (int e = head[at]; e >= 0; e = next_edge[e]) {
                if (e / 2 == came) continue;
                int to = path[3 * (e / 2) + 1 - (e % 2)];
                int nxt = 2 * to + (has || to == temple);
                if (!done[nxt]) heap_push(top.d + path[3 * (e / 2) + 2], nxt, e / 2);
            }
        } else {
            if (first[key] == came) continue;
            done[key] = 1;
            int skipped = first[key];
            if (skipped < 0) continue;
            int to = path[3 * skipped] + path[3 * skipped + 1] - at;
            int nxt = 2 * to + (has || to == temple);
            if (!done[nxt]) heap_push(top.d + path[3 * skipped + 2], nxt, skipped);
        }
    }
    return -1;
}

int main(void) {
    static int path[90001];
    int n, m, p;
    if (scanf("%d %d %d", &n, &m, &p) != 3) return 0;
    for (int i = 0; i < 3 * m; i++) scanf("%d", &path[i]);
    printf("%lld\n", quickest_trip(n, p, m, path));
    return 0;
}
