#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long e[3]; } Ends;

static long long low(long long a, long long b) { return a < b ? a : b; }

static Ends merge_ends(Ends a, Ends b) {
    Ends r;
    r.e[0] = a.e[0] + b.e[0];
    r.e[1] = low(a.e[0] + b.e[1], a.e[1] + b.e[0]);
    r.e[2] = low(a.e[0] + b.e[2], low(a.e[1] + b.e[1], a.e[2] + b.e[0]));
    return r;
}

/* lanes holds u, v, w for each of the m lanes. Return the smallest total length. */
long long shortest_round(int n, int m, const int* lanes) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* len = (int*)malloc((2 * m + 1) * sizeof(int));
    int* degree = (int*)calloc(n + 1, sizeof(int));
    int* depth = (int*)malloc((n + 1) * sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* up = (int*)calloc(n + 1, sizeof(int));
    int* at = (int*)malloc((n + 1) * sizeof(int));
    int* looped = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    int* stack = (int*)malloc(n * sizeof(int));
    /* loops topped at a vertex: lowest vertex and closing length, as a linked list */
    int* loop_head = (int*)malloc((n + 1) * sizeof(int));
    int* loop_next = (int*)malloc((m + 1) * sizeof(int));
    int* loop_low = (int*)malloc((m + 1) * sizeof(int));
    int* loop_close = (int*)malloc((m + 1) * sizeof(int));
    int* chain = (int*)malloc((n + 1) * sizeof(int));
    long long total = 0;
    int count = 0, loops = 0;
    for (int v = 0; v <= n; v++) head[v] = loop_head[v] = depth[v] = -1;
    for (int i = 0; i < m; i++) {
        total += lanes[3 * i + 2];
        for (int side = 0; side < 2; side++) {
            int u = lanes[3 * i + side], v = lanes[3 * i + 1 - side];
            to[count] = v;
            len[count] = lanes[3 * i + 2];
            next[count] = head[u];
            head[u] = count++;
            degree[u]++;
        }
    }
    for (int v = 0; v <= n; v++) at[v] = head[v];
    int size = 1, top = 1;
    order[0] = stack[0] = 1;
    depth[1] = 0;
    while (top > 0) {
        int v = stack[top - 1];
        int e = at[v];
        if (e < 0) {
            top--;
            continue;
        }
        at[v] = next[e];
        int u = to[e];
        if (depth[u] < 0) {
            depth[u] = depth[v] + 1;
            parent[u] = v;
            up[u] = len[e];
            order[size++] = u;
            stack[top++] = u;
        } else if (u != parent[v] && depth[u] < depth[v]) {
            for (int x = v; x != u; x = parent[x]) looped[x] = 1;
            loop_low[loops] = v;
            loop_close[loops] = len[e];
            loop_next[loops] = loop_head[u];
            loop_head[u] = loops++;
        }
    }
    const long long INF = 1LL << 60;
    Ends* best = (Ends*)calloc(n + 1, sizeof(Ends));
    int* odd = (int*)calloc(n + 1, sizeof(int));
    int* child = (int*)malloc((n + 1) * sizeof(int));
    int* sibling = (int*)malloc((n + 1) * sizeof(int));
    for (int v = 1; v <= n; v++) {
        odd[v] = degree[v] & 1;
        child[v] = -1;
    }
    for (int i = 1; i < n; i++) {
        int c = order[i];
        if (!looped[c]) {
            sibling[c] = child[parent[c]];
            child[parent[c]] = c;
        }
    }
    for (int i = n - 1; i >= 0; i--) {
        int v = order[i];
        Ends here = best[v];
        for (int c = child[v]; c >= 0; c = sibling[c]) {
            Ends val;
            for (int k = 0; k < 3; k++) val.e[k] = best[c].e[k] + (((odd[c] + k) & 1) ? up[c] : 0);
            here = merge_ends(here, val);
            odd[v] ^= odd[c];
        }
        for (int l = loop_head[v]; l >= 0; l = loop_next[l]) {
            int length = 0;
            for (int x = loop_low[l]; x != v; x = parent[x]) chain[length++] = x;
            long long state[6] = {0, INF, INF, 0, INF, INF};
            state[3] = up[chain[length - 1]];
            for (int j = length - 1; j >= 0; j--) {
                int x = chain[j];
                long long w = j > 0 ? up[chain[j - 1]] : loop_close[l];
                long long now[6] = {INF, INF, INF, INF, INF, INF};
                for (int bit = 0; bit < 2; bit++)
                    for (int used = 0; used < 3; used++) {
                        long long cost = state[bit * 3 + used];
                        if (cost >= INF) continue;
                        for (int k = 0; k + used < 3; k++) {
                            int turned = bit ^ odd[x] ^ (k & 1);
                            long long value = cost + best[x].e[k] + (turned ? w : 0);
                            now[turned * 3 + used + k] = low(now[turned * 3 + used + k], value);
                        }
                    }
                memcpy(state, now, sizeof state);
                odd[v] ^= odd[x];
            }
            Ends val;
            for (int k = 0; k < 3; k++) val.e[k] = low(state[k], state[3 + k]);
            here = merge_ends(here, val);
        }
        best[v] = here;
    }
    return total + best[1].e[2];
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* lanes = (int*)malloc((3 * m + 1) * sizeof(int));
    for (int i = 0; i < 3 * m; i++) scanf("%d", &lanes[i]);
    printf("%lld\n", shortest_round(n, m, lanes));
    return 0;
}
