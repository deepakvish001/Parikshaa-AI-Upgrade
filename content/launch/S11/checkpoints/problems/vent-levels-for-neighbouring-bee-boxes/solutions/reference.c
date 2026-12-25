#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define NODES 1200
#define ARCS 40000
static int head[NODES], link_[ARCS], to_[ARCS], dist[NODES], cur[NODES], used;
static long long cap[ARCS];

static void add_arc(int a, int b, long long forward, long long backward) {
    to_[used] = b;
    cap[used] = forward;
    link_[used] = head[a];
    head[a] = used++;
    to_[used] = a;
    cap[used] = backward;
    link_[used] = head[b];
    head[b] = used++;
}

static long long push(int v, int sink, long long most) {
    if (v == sink) return most;
    for (; cur[v] >= 0; cur[v] = link_[cur[v]]) {
        int e = cur[v];
        if (cap[e] <= 0 || dist[to_[e]] != dist[v] - 1) continue;
        long long got = push(to_[e], sink, most < cap[e] ? most : cap[e]);
        if (got > 0) {
            cap[e] -= got;
            cap[e ^ 1] += got;
            return got;
        }
    }
    dist[v] = -1;
    return 0;
}

static int levels(int source, int sink) {
    int queue[NODES], size = 1;
    for (int v = 0; v <= sink; v++) {
        dist[v] = -1;
        cur[v] = head[v];
    }
    dist[sink] = 0;
    queue[0] = sink;
    for (int k = 0; k < size; k++) {
        int v = queue[k];
        for (int e = head[v]; e >= 0; e = link_[e])
            if (dist[to_[e]] < 0 && cap[e ^ 1] > 0) {
                dist[to_[e]] = dist[v] + 1;
                queue[size++] = to_[e];
            }
    }
    return dist[source] >= 0;
}

/* p[i*k + j] is the cost of level j+1 for box i; wall i is walls[3i..3i+2] = u, v, w with boxes from 1. */
long long least_trouble(int n, int k, int d, const long long* p, int m, const long long* walls) {
    int source = n * (k - 1), sink = source + 1;
    long long far = 100000000000000LL;
    used = 0;
    for (int v = 0; v <= sink; v++) head[v] = -1;
    for (int i = 0; i < n; i++) {
        int first = i * (k - 1);
        add_arc(source, first, p[i * k], 0);
        for (int j = 1; j < k - 1; j++) add_arc(first + j - 1, first + j, p[i * k + j], far);
        add_arc(first + k - 2, sink, p[i * k + k - 1], 0);
    }
    for (int t = 0; t < m; t++) {
        int a = (int)(walls[3 * t] - 1) * (k - 1), b = (int)(walls[3 * t + 1] - 1) * (k - 1);
        long long w = walls[3 * t + 2];
        for (int j = 0; j < k - 1; j++) add_arc(a + j, b + j, w, w);
        for (int j = 0; j < k - 1 - d; j++) {
            add_arc(a + j + d, b + j, far, 0);
            add_arc(b + j + d, a + j, far, 0);
        }
    }
    long long total = 0;
    while (levels(source, sink)) {
        for (long long got = push(source, sink, far); got > 0; got = push(source, sink, far)) total += got;
    }
    return total;
}

int main(void) {
    int n, m, k, d;
    if (scanf("%d %d %d %d", &n, &m, &k, &d) != 4) return 0;
    long long* p = (long long*)malloc((size_t)n * k * sizeof(long long));
    for (int i = 0; i < n * k; i++) scanf("%lld", &p[i]);
    long long* walls = (long long*)malloc(3 * (size_t)(m + 1) * sizeof(long long));
    for (int i = 0; i < 3 * m; i++) scanf("%lld", &walls[i]);
    printf("%lld\n", least_trouble(n, k, d, p, m, walls));
    free(p);
    free(walls);
    return 0;
}
