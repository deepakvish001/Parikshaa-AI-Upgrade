#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int head[30005], nxt[80005], to[80005], tin[30005], low[30005], parent[30005], via[30005], depth_[30005], jump[30005], order_[30005], stack_[30005], inside[30005];

static int meet(int a, int b) {
    if (depth_[a] < depth_[b]) {
        int t = a;
        a = b;
        b = t;
    }
    while (depth_[a] > depth_[b]) a = depth_[jump[a]] >= depth_[b] ? jump[a] : parent[a];
    while (a != b) {
        if (jump[a] != jump[b]) {
            a = jump[a];
            b = jump[b];
        } else {
            a = parent[a];
            b = parent[b];
        }
    }
    return a;
}

/* Cable e + 1 joins u[e] and v[e]; call j is between a[j] and b[j]. Returns the cable and writes the calls lost. */
int weakest_cable(int n, int m, const int* u, const int* v, int k, const int* a, const int* b, int* lost_calls) {
    memset(head, -1, sizeof(head));
    for (int s = 0; s < 2 * m; s++) {
        int from = s % 2 ? v[s / 2] : u[s / 2];
        to[s] = s % 2 ? u[s / 2] : v[s / 2];
        nxt[s] = head[from];
        head[from] = s;
    }
    int clock = 1, top = 1, found = 1;
    tin[1] = low[1] = 1;
    jump[1] = 1;
    via[1] = -1;
    stack_[0] = order_[0] = 1;
    while (top > 0) {
        int x = stack_[top - 1];
        int s = head[x];
        if (s >= 0) {
            head[x] = nxt[s];
            int y = to[s], e = s / 2;
            if (e == via[x]) continue;
            if (tin[y]) {
                if (tin[y] < low[x]) low[x] = tin[y];
                continue;
            }
            tin[y] = low[y] = ++clock;
            parent[y] = x;
            via[y] = e;
            depth_[y] = depth_[x] + 1;
            int j = jump[x];
            jump[y] = depth_[x] - depth_[j] == depth_[j] - depth_[jump[j]] ? jump[j] : x;
            order_[found++] = y;
            stack_[top++] = y;
        } else {
            top--;
            if (top > 0 && low[x] < low[stack_[top - 1]]) low[stack_[top - 1]] = low[x];
        }
    }
    for (int j = 0; j < k; j++) {
        inside[a[j]]++;
        inside[b[j]]++;
        inside[meet(a[j], b[j])] -= 2;
    }
    int best = 0, lost = 0;
    for (int i = n - 1; i > 0; i--) {
        int y = order_[i];
        inside[parent[y]] += inside[y];
        if (low[y] > tin[parent[y]]) {
            int e = via[y] + 1, count = inside[y];
            if (count > lost || (count == lost && count && e < best)) {
                best = e;
                lost = count;
            }
        }
    }
    *lost_calls = lost;
    return best;
}

int main(void) {
    static int u[40005], v[40005], a[20005], b[20005];
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    for (int e = 0; e < m; e++) scanf("%d %d", &u[e], &v[e]);
    for (int j = 0; j < k; j++) scanf("%d %d", &a[j], &b[j]);
    int lost;
    int cable = weakest_cable(n, m, u, v, k, a, b, &lost);
    printf("%d %d\n", cable, lost);
    return 0;
}
