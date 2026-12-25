#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOST 30000
static int head[1100], nxt[MOST], dest[MOST], level_[1100], used_[1100], queue_[1100], path_[1100], edges_;
static long long cap_[MOST];

static void add_edge(int u, int v, long long forward, long long backward) {
    if (u == v) return;
    dest[edges_] = v;
    cap_[edges_] = forward;
    nxt[edges_] = head[u];
    head[u] = edges_++;
    dest[edges_] = u;
    cap_[edges_] = backward;
    nxt[edges_] = head[v];
    head[v] = edges_++;
}

static long long run_flow(int size, long long huge) {
    long long total = 0;
    while (total < huge) {
        for (int i = 0; i < size; i++) level_[i] = -1;
        level_[0] = 0;
        queue_[0] = 0;
        int tail = 1;
        for (int h = 0; h < tail; h++) {
            int u = queue_[h];
            for (int e = head[u]; e >= 0; e = nxt[e])
                if (cap_[e] > 0 && level_[dest[e]] < 0) {
                    level_[dest[e]] = level_[u] + 1;
                    queue_[tail++] = dest[e];
                }
        }
        if (level_[1] < 0) break;
        memcpy(used_, head, size * sizeof(int));
        int u = 0, length = 0;
        while (total < huge) {
            if (u == 1) {
                long long push = huge;
                for (int k = 0; k < length; k++)
                    if (cap_[path_[k]] < push) push = cap_[path_[k]];
                total += push;
                int first = -1;
                for (int k = 0; k < length; k++) {
                    cap_[path_[k]] -= push;
                    cap_[path_[k] ^ 1] += push;
                    if (first < 0 && cap_[path_[k]] == 0) first = k;
                }
                u = dest[path_[first] ^ 1];
                length = first;
                continue;
            }
            while (used_[u] >= 0 && !(cap_[used_[u]] > 0 && level_[dest[used_[u]]] == level_[u] + 1)) used_[u] = nxt[used_[u]];
            if (used_[u] >= 0) {
                path_[length++] = used_[u];
                u = dest[used_[u]];
            } else {
                level_[u] = -1;
                if (length == 0) break;
                u = dest[path_[--length] ^ 1];
                used_[u] = nxt[used_[u]];
            }
        }
    }
    return total;
}

static int node_of(int i, int d, int days) {
    return d == 1 ? 0 : d == days + 1 ? 1 : 2 + i * (days - 1) + d - 2;
}

/* cost[i * days + d - 1] is the cost of part i + 1 on day d; a rule or a share is three numbers in a row. */
long long cheapest_plan(int n, int days, const int* cost, int a, const int* rules, int s, const int* shares) {
    const long long huge = 1LL << 50;
    int size = 2 + n * (days - 1);
    edges_ = 0;
    for (int i = 0; i < 1100; i++) head[i] = -1;
    for (int i = 0; i < n; i++)
        for (int d = 1; d <= days; d++) add_edge(node_of(i, d, days), node_of(i, d + 1, days), cost[i * days + d - 1], huge);
    for (int r = 0; r < a; r++)
        for (int d = 1; d <= days; d++) {
            int g = rules[3 * r + 2];
            int target = d + g <= days ? node_of(rules[3 * r + 1] - 1, d + g, days) : 1;
            add_edge(node_of(rules[3 * r] - 1, d, days), target, huge, 0);
        }
    for (int r = 0; r < s; r++)
        for (int d = 2; d <= days; d++) {
            int w = shares[3 * r + 2];
            add_edge(node_of(shares[3 * r] - 1, d, days), node_of(shares[3 * r + 1] - 1, d, days), w, w);
        }
    long long total = run_flow(size, huge);
    return total < huge ? total : -1;
}

int main(void) {
    int n, days, a, s;
    if (scanf("%d %d %d %d", &n, &days, &a, &s) != 4) return 0;
    static int cost[1000], rules[450], shares[450];
    for (int i = 0; i < n * days; i++) scanf("%d", &cost[i]);
    for (int i = 0; i < 3 * a; i++) scanf("%d", &rules[i]);
    for (int i = 0; i < 3 * s; i++) scanf("%d", &shares[i]);
    printf("%lld\n", cheapest_plan(n, days, cost, a, rules, s, shares));
    return 0;
}
