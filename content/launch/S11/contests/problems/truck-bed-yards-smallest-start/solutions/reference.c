#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long a, lo, hi;
} Step;

static const Step NOTHING = {0, -1000000000000000000LL, 1000000000000000000LL};

/* first f, then g */
static Step join_steps(Step f, Step g) {
    long long low = f.lo + g.a, high = f.hi + g.a;
    Step r;
    r.a = f.a + g.a;
    r.lo = low < g.lo ? g.lo : low > g.hi ? g.hi : low;
    r.hi = high < g.lo ? g.lo : high > g.hi ? g.hi : high;
    return r;
}

static Step down_tree[70000], up_tree[70000];
static int base_size = 1;

static Step stretch(int left, int right, int backwards) {
    Step low = NOTHING, high = NOTHING;
    for (left += base_size, right += base_size + 1; left < right; left >>= 1, right >>= 1) {
        if (left & 1) {
            low = backwards ? join_steps(up_tree[left], low) : join_steps(low, down_tree[left]);
            left++;
        }
        if (right & 1) {
            --right;
            high = backwards ? join_steps(high, up_tree[right]) : join_steps(down_tree[right], high);
        }
    }
    return backwards ? join_steps(high, low) : join_steps(low, high);
}

/* a and h are indexed 1..n, road i joins from[i] and to[i], op j is ops[j]. Writes the answers of kind 2
   to out and returns how many there are. */
int answer_trips(int n, const int* a, const int* h, const int* from, const int* to, int q,
                 int (*ops)[4], long long* out) {
    int* start = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc(2 * n * sizeof(int));
    int* end = (int*)malloc(2 * n * sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* depth = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n, sizeof(int));
    int* sz = (int*)calloc(n + 1, sizeof(int));
    int* heavy = (int*)calloc(n + 1, sizeof(int));
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* pos = (int*)calloc(n + 1, sizeof(int));
    int edges = 0;
    for (int w = 0; w <= n; w++) start[w] = -1;
    for (int i = 0; i < n - 1; i++) {
        end[edges] = to[i];
        nxt[edges] = start[from[i]];
        start[from[i]] = edges++;
        end[edges] = from[i];
        nxt[edges] = start[to[i]];
        start[to[i]] = edges++;
    }
    order[0] = 1;
    for (int i = 0, count = 1; i < n; i++) {
        int w = order[i];
        for (int e = start[w]; e >= 0; e = nxt[e]) {
            int z = end[e];
            if (z != parent[w]) {
                parent[z] = w;
                depth[z] = depth[w] + 1;
                order[count++] = z;
            }
        }
    }
    for (int w = 1; w <= n; w++) sz[w] = 1;
    for (int i = n - 1; i > 0; i--) {
        int w = order[i], p = parent[w];
        sz[p] += sz[w];
        if (!heavy[p] || sz[w] > sz[heavy[p]]) heavy[p] = w;
    }
    int used = 0;
    for (int i = 0; i < n; i++) {
        int w = order[i];
        if (w == 1 || heavy[parent[w]] != w)
            for (int z = w; z; z = heavy[z]) {
                head[z] = w;
                pos[z] = used++;
            }
    }
    while (base_size < n) base_size *= 2;
    for (int i = 0; i < 2 * base_size; i++) down_tree[i] = up_tree[i] = NOTHING;
    for (int w = 1; w <= n; w++) {
        Step s = {a[w], 0, h[w]};
        down_tree[base_size + pos[w]] = up_tree[base_size + pos[w]] = s;
    }
    for (int i = base_size - 1; i > 0; i--) {
        down_tree[i] = join_steps(down_tree[2 * i], down_tree[2 * i + 1]);
        up_tree[i] = join_steps(up_tree[2 * i + 1], up_tree[2 * i]);
    }
    int count = 0;
    for (int j = 0; j < q; j++) {
        if (ops[j][0] == 1) {
            int i = base_size + pos[ops[j][1]];
            Step s = {ops[j][2], 0, ops[j][3]};
            down_tree[i] = up_tree[i] = s;
            for (i >>= 1; i; i >>= 1) {
                down_tree[i] = join_steps(down_tree[2 * i], down_tree[2 * i + 1]);
                up_tree[i] = join_steps(up_tree[2 * i + 1], up_tree[2 * i]);
            }
            continue;
        }
        int u = ops[j][1], v = ops[j][2];
        long long s = ops[j][3];
        Step first = NOTHING, last = NOTHING;
        while (head[u] != head[v]) {
            if (depth[head[u]] >= depth[head[v]]) {
                first = join_steps(first, stretch(pos[head[u]], pos[u], 1));
                u = parent[head[u]];
            } else {
                last = join_steps(stretch(pos[head[v]], pos[v], 0), last);
                v = parent[head[v]];
            }
        }
        if (depth[u] >= depth[v]) first = join_steps(first, stretch(pos[v], pos[u], 1));
        else first = join_steps(first, stretch(pos[u], pos[v], 0));
        Step all = join_steps(first, last);
        out[count++] = all.hi < s ? -1 : all.lo >= s ? 0 : (s - all.a > 0 ? s - all.a : 0);
    }
    free(start); free(nxt); free(end); free(parent); free(depth);
    free(order); free(sz); free(heavy); free(head); free(pos);
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* a = (int*)malloc((n + 1) * sizeof(int));
    int* h = (int*)malloc((n + 1) * sizeof(int));
    for (int w = 1; w <= n; w++) scanf("%d", &a[w]);
    for (int w = 1; w <= n; w++) scanf("%d", &h[w]);
    int* from = (int*)malloc(n * sizeof(int));
    int* to = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &from[i], &to[i]);
    int (*ops)[4] = malloc(q * sizeof(*ops));
    for (int j = 0; j < q; j++)
        scanf("%d %d %d %d", &ops[j][0], &ops[j][1], &ops[j][2], &ops[j][3]);
    long long* out = (long long*)malloc(q * sizeof(long long));
    int count = answer_trips(n, a, h, from, to, q, ops, out);
    for (int j = 0; j < count; j++) printf("%lld\n", out[j]);
    return 0;
}
