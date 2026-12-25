#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int head_[50005], next_[100005], to_[100005], edges_;
static void add_edge(int a, int b) {
    to_[++edges_] = b; next_[edges_] = head_[a]; head_[a] = edges_;
}
static void search_from(int n, int source, int* dist) {
    static int order[50005];
    int len = 0;
    for (int i = 0; i <= n; i++) dist[i] = -1;
    dist[source] = 0;
    order[len++] = source;
    for (int h = 0; h < len; h++) {
        int u = order[h];
        for (int e = head_[u]; e; e = next_[e])
            if (dist[to_[e]] < 0) {
                dist[to_[e]] = dist[u] + 1;
                order[len++] = to_[e];
            }
    }
}
/* road i joins a[i] and b[i]. out gets length, possible and certain. */
void route_offices(int n, int m, const int* a, const int* b, int* out) {
    static int start[50005], stop[50005], layer[50005];
    for (int i = 0; i < m; i++) {
        add_edge(a[i], b[i]);
        add_edge(b[i], a[i]);
    }
    search_from(n, 1, start);
    search_from(n, n, stop);
    int length = start[n];
    out[0] = length;
    out[1] = out[2] = 0;
    if (length < 0) return;
    for (int v = 1; v <= n; v++)
        if (start[v] >= 0 && start[v] + stop[v] == length) layer[start[v]]++;
    for (int d = 0; d <= length; d++) {
        out[1] += layer[d];
        out[2] += layer[d] == 1;
    }
}

int main(void) {
    static int a[50005], b[50005];
    int n, m, out[3];
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    route_offices(n, m, a, b, out);
    printf("%d %d %d\n", out[0], out[1], out[2]);
    return 0;
}
