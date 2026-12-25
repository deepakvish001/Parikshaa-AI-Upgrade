#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define FAR 1000000000000000000LL
typedef struct { long long d; int u; } Item;
static int head_[20005], next_[40005], to_[40005], len_[40005], edges_;
static void add_edge(int a, int b, int t) {
    to_[++edges_] = b; len_[edges_] = t; next_[edges_] = head_[a]; head_[a] = edges_;
}
static void times(int n, int source, long long* dist) {
    static Item heap[100005];
    int size = 0;
    for (int i = 0; i <= n; i++) dist[i] = FAR;
    dist[source] = 0;
    heap[size++] = (Item){0, source};
    while (size) {
        Item top = heap[0], last = heap[--size];
        int k = 0;
        while (2 * k + 1 < size) {
            int c = 2 * k + 1;
            if (c + 1 < size && heap[c + 1].d < heap[c].d) c++;
            if (heap[c].d >= last.d) break;
            heap[k] = heap[c];
            k = c;
        }
        if (size) heap[k] = last;
        if (top.d > dist[top.u]) continue;
        for (int e = head_[top.u]; e; e = next_[e]) {
            long long d = top.d + len_[e];
            int v = to_[e];
            if (d < dist[v]) {
                dist[v] = d;
                int at = size++;
                while (at > 0 && heap[(at - 1) / 2].d > d) { heap[at] = heap[(at - 1) / 2]; at = (at - 1) / 2; }
                heap[at] = (Item){d, v};
            }
        }
    }
}
/* road i is road[3i], road[3i+1], road[3i+2]; offers the same. Returns the time and writes the offer number. */
long long best_shortcut(int n, int m, const int* road, int k, const int* offer, int* pick) {
    static long long start[20005], stop[20005];
    for (int i = 0; i < m; i++) {
        add_edge(road[3 * i], road[3 * i + 1], road[3 * i + 2]);
        add_edge(road[3 * i + 1], road[3 * i], road[3 * i + 2]);
    }
    times(n, 1, start);
    times(n, n, stop);
    long long best = start[n];
    *pick = 0;
    for (int i = 0; i < k; i++) {
        int a = offer[3 * i], b = offer[3 * i + 1], w = offer[3 * i + 2];
        long long x = start[a] + w + stop[b], y = start[b] + w + stop[a];
        long long t = x < y ? x : y;
        if (t < best) { best = t; *pick = i + 1; }
    }
    return best >= FAR ? -1 : best;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int* road = (int*)malloc((3 * m + 3) * sizeof(int));
    int* offer = (int*)malloc((3 * k + 3) * sizeof(int));
    for (int i = 0; i < 3 * m; i++) scanf("%d", &road[i]);
    for (int i = 0; i < 3 * k; i++) scanf("%d", &offer[i]);
    int pick;
    long long t = best_shortcut(n, m, road, k, offer, &pick);
    printf("%lld %d\n", t, pick);
    return 0;
}
