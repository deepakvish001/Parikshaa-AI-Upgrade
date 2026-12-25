#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int *head, *next, *to, *cost;
} Graph;

static int n_stations;

static Graph make(int n, int e) {
    Graph g;
    g.head = (int*)malloc((n + 1) * sizeof(int));
    g.next = (int*)malloc((e + 1) * sizeof(int));
    g.to = (int*)malloc((e + 1) * sizeof(int));
    g.cost = (int*)malloc((e + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) g.head[i] = -1;
    return g;
}

static void add(Graph g, int e, int x, int y, int w) {
    g.to[e] = y;
    g.cost[e] = w;
    g.next[e] = g.head[x];
    g.head[x] = e;
}

static int spread(Graph g, int start, char* seen, int* stack, int power) {
    int top = 0, reached = 1;
    stack[top++] = start;
    seen[start] = 1;
    while (top > 0) {
        int x = stack[--top];
        for (int e = g.head[x]; e >= 0; e = g.next[e]) {
            if (g.cost[e] <= power && !seen[g.to[e]]) {
                seen[g.to[e]] = 1;
                stack[top++] = g.to[e];
                reached++;
            }
        }
    }
    return reached;
}

static int good(Graph out, Graph back, int power, char* seen, int* stack) {
    int n = n_stations, root = 1;
    memset(seen, 0, n + 1);
    for (int s = 1; s <= n; s++) {
        if (!seen[s]) {
            root = s;
            spread(out, s, seen, stack, power);
        }
    }
    memset(seen, 0, n + 1);
    if (spread(out, root, seen, stack, power) < n) return 0;
    memset(seen, 0, n + 1);
    return spread(back, root, seen, stack, power);
}

static int ascending(const void* x, const void* y) {
    return (*(const int*)x > *(const int*)y) - (*(const int*)x < *(const int*)y);
}
/* belts holds u, v, w. Returns P (or -1) and writes the number of good stations. */
int cheapest_power(int n, int m, const int* belts, int* count) {
    n_stations = n;
    Graph out = make(n, 2 * m), back = make(n, 2 * m);
    int* levels = (int*)calloc(m + 1, sizeof(int));
    for (int j = 0; j < m; j++) {
        int u = belts[3 * j], v = belts[3 * j + 1], w = belts[3 * j + 2];
        add(out, 2 * j, u, v, 0);
        add(out, 2 * j + 1, v, u, w);
        add(back, 2 * j, v, u, 0);
        add(back, 2 * j + 1, u, v, w);
        levels[j + 1] = w;
    }
    qsort(levels, m + 1, sizeof(int), ascending);
    char* seen = (char*)malloc(n + 1);
    int* stack = (int*)malloc((n + 1) * sizeof(int));
    *count = 0;
    if (!good(out, back, levels[m], seen, stack)) return -1;
    int low = -1, high = m;
    while (high - low > 1) {
        int mid = (low + high) / 2;
        if (good(out, back, levels[mid], seen, stack)) high = mid;
        else low = mid;
    }
    *count = good(out, back, levels[high], seen, stack);
    return levels[high];
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* belts = (int*)malloc((3 * (size_t)m + 1) * sizeof(int));
    for (int i = 0; i < 3 * m; i++) scanf("%d", &belts[i]);
    int count;
    int power = cheapest_power(n, m, belts, &count);
    if (power < 0) printf("-1\n");
    else printf("%d %d\n", power, count);
    return 0;
}
