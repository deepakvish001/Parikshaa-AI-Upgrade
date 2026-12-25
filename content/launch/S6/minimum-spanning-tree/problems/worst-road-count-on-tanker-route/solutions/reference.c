#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define LOG 15
#define N 20001

static int up[LOG][N], cost_of[LOG][N], times_of[LOG][N];
static int top_cost, top_times;

static int by_cost_number(const void* a, const void* b) {
    const int* p = (const int*)a;
    const int* q = (const int*)b;
    return p[2] != q[2] ? p[2] - q[2] : p[3] - q[3];
}

static int find_root(int* parent, int x) {
    while (parent[x] != x) x = parent[x] = parent[parent[x]];
    return x;
}

static void add(int c, int k) {
    if (c > top_cost) {
        top_cost = c;
        top_times = k;
    } else if (c == top_cost) {
        top_times += k;
    }
}

/* roads[4*i..] are u, v, c and the road's number; queries[2*i..] are a, b. Writes cost and count into answers[2*i..]. */
void route_worst(int n, int m, int q, int* roads, const int* queries, int* answers) {
    qsort(roads, m, 4 * sizeof(int), by_cost_number);
    int* group = (int*)malloc((n + 1) * sizeof(int));
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* link = (int*)malloc(2 * n * sizeof(int));
    int* to = (int*)malloc(2 * n * sizeof(int));
    int* price = (int*)malloc(2 * n * sizeof(int));
    int* depth = (int*)calloc(n + 1, sizeof(int));
    int* stack = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) {
        group[i] = i;
        head[i] = -1;
        up[0][i] = 1;
    }
    int used = 0;
    for (int i = 0; i < m; i++) {
        int* r = roads + 4 * i;
        int x = find_root(group, r[0]), y = find_root(group, r[1]);
        if (x == y) continue;
        group[x] = y;
        for (int side = 0; side < 2; side++) {
            to[used] = r[1 - side];
            price[used] = r[2];
            link[used] = head[r[side]];
            head[r[side]] = used++;
        }
    }
    int size = 0;
    stack[size++] = 1;
    while (size > 0) {
        int at = stack[--size];
        for (int e = head[at]; e >= 0; e = link[e]) {
            int other = to[e];
            if (at != 1 && other == up[0][at]) continue;
            depth[other] = depth[at] + 1;
            up[0][other] = at;
            cost_of[0][other] = price[e];
            times_of[0][other] = 1;
            stack[size++] = other;
        }
    }
    for (int k = 1; k < LOG; k++)
        for (int i = 0; i <= n; i++) {
            int mid = up[k - 1][i];
            up[k][i] = up[k - 1][mid];
            top_cost = cost_of[k - 1][i];
            top_times = times_of[k - 1][i];
            add(cost_of[k - 1][mid], times_of[k - 1][mid]);
            cost_of[k][i] = top_cost;
            times_of[k][i] = top_times;
        }
    for (int i = 0; i < q; i++) {
        int a = queries[2 * i], b = queries[2 * i + 1];
        top_cost = 0;
        top_times = 0;
        if (depth[a] < depth[b]) {
            int t = a;
            a = b;
            b = t;
        }
        for (int k = LOG - 1; k >= 0; k--)
            if ((depth[a] - depth[b]) >> k & 1) {
                add(cost_of[k][a], times_of[k][a]);
                a = up[k][a];
            }
        if (a != b) {
            for (int k = LOG - 1; k >= 0; k--)
                if (up[k][a] != up[k][b]) {
                    add(cost_of[k][a], times_of[k][a]);
                    add(cost_of[k][b], times_of[k][b]);
                    a = up[k][a];
                    b = up[k][b];
                }
            add(cost_of[0][a], times_of[0][a]);
            add(cost_of[0][b], times_of[0][b]);
        }
        answers[2 * i] = top_cost;
        answers[2 * i + 1] = top_times;
    }
    free(group);
    free(head);
    free(link);
    free(to);
    free(price);
    free(depth);
    free(stack);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* roads = (int*)malloc(4 * m * sizeof(int));
    for (int i = 0; i < m; i++) {
        scanf("%d %d %d", &roads[4 * i], &roads[4 * i + 1], &roads[4 * i + 2]);
        roads[4 * i + 3] = i;
    }
    int* queries = (int*)malloc(2 * q * sizeof(int));
    for (int i = 0; i < 2 * q; i++) scanf("%d", &queries[i]);
    int* answers = (int*)malloc(2 * q * sizeof(int));
    route_worst(n, m, q, roads, queries, answers);
    for (int i = 0; i < q; i++) printf("%d %d\n", answers[2 * i], answers[2 * i + 1]);
    free(roads);
    free(queries);
    free(answers);
    return 0;
}
