#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long tree_[30005];
static int limit_;

static void push(int i, long long d) {
    for (; i <= limit_; i += i & -i) tree_[i] += d;
}

static void add(int left, int right, long long x) {
    push(left, x);
    push(right + 1, -x);
}

static long long at(int i) {
    long long total = 0;
    for (; i > 0; i &= i - 1) total += tree_[i];
    return total;
}

/* parent[i] is p_i for i >= 2; ops[k] is {1, u, v, x} or {2, w, 0, 0}. Writes the answers and returns how many. */
int felt_heat(int n, const int* parent, int q, int (*ops)[4], long long* answers) {
    static int size[30005], heavy[30005], depth[30005], head[30005], pos[30005];
    static long long light[30005];
    limit_ = n + 1;
    for (int i = 1; i <= n; i++) size[i] = 1;
    for (int i = n; i > 1; i--) {
        int p = parent[i];
        size[p] += size[i];
        if (!heavy[p] || size[i] > size[heavy[p]]) heavy[p] = i;
    }
    int used = 0, total_answers = 0;
    for (int i = 1; i <= n; i++) {
        if (i > 1) {
            depth[i] = depth[parent[i]] + 1;
            if (heavy[parent[i]] == i) continue;
        }
        for (int v = i; v; v = heavy[v]) {
            head[v] = i;
            pos[v] = ++used;
        }
    }
    for (int k = 0; k < q; k++) {
        if (ops[k][0] == 1) {
            int u = ops[k][1], v = ops[k][2], x = ops[k][3];
            while (head[u] != head[v]) {
                if (depth[head[u]] < depth[head[v]]) {
                    int t = u;
                    u = v;
                    v = t;
                }
                int top = head[u];
                add(pos[top], pos[u], x);
                light[parent[top]] += x;
                u = parent[top];
            }
            if (pos[u] > pos[v]) {
                int t = u;
                u = v;
                v = t;
            }
            add(pos[u], pos[v], x);
            if (u == head[u] && u > 1) light[parent[u]] += x;
        } else {
            int w = ops[k][1];
            long long total = at(pos[w]) + light[w];
            if (w > 1) total += at(pos[parent[w]]);
            if (heavy[w]) total += at(pos[heavy[w]]);
            answers[total_answers++] = total;
        }
    }
    return total_answers;
}

int main(void) {
    static int parent[30005], ops[30005][4];
    static long long answers[30005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int k = 0; k < q; k++) {
        scanf("%d %d", &ops[k][0], &ops[k][1]);
        if (ops[k][0] == 1) scanf("%d %d", &ops[k][2], &ops[k][3]);
    }
    int total = felt_heat(n, parent, q, ops, answers);
    for (int i = 0; i < total; i++) printf("%lld\n", answers[i]);
    return 0;
}
