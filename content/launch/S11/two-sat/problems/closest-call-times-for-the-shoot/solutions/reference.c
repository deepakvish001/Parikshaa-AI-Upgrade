#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Component number of every node; a component is numbered after all the ones it reaches. */
void components(int nodes, int m, const int* tail, const int* head, int* comp) {
    int* start = (int*)calloc(nodes + 1, sizeof(int));
    int* to = (int*)malloc((m + 1) * sizeof(int));
    int* edge = (int*)malloc((nodes + 1) * sizeof(int));
    int* seen = (int*)calloc(nodes, sizeof(int));
    int* low = (int*)calloc(nodes, sizeof(int));
    int* held = (int*)malloc(nodes * sizeof(int));
    int* work = (int*)malloc(nodes * sizeof(int));
    for (int e = 0; e < m; e++) start[tail[e] + 1]++;
    for (int u = 0; u < nodes; u++) start[u + 1] += start[u];
    for (int u = 0; u < nodes; u++) edge[u] = start[u];
    for (int e = 0; e < m; e++) to[edge[tail[e]]++] = head[e];
    for (int u = 0; u < nodes; u++) {
        edge[u] = start[u];
        comp[u] = -1;
    }
    int timer = 0, parts = 0, kept = 0;
    for (int root = 0; root < nodes; root++) {
        if (seen[root]) continue;
        int depth = 0;
        work[depth++] = root;
        while (depth > 0) {
            int u = work[depth - 1];
            if (!seen[u]) {
                seen[u] = low[u] = ++timer;
                held[kept++] = u;
            }
            if (edge[u] < start[u + 1]) {
                int v = to[edge[u]++];
                if (!seen[v]) work[depth++] = v;
                else if (comp[v] < 0 && seen[v] < low[u]) low[u] = seen[v];
                continue;
            }
            depth--;
            if (depth > 0 && low[u] < low[work[depth - 1]]) low[work[depth - 1]] = low[u];
            if (low[u] == seen[u]) {
                int w;
                do {
                    w = held[--kept];
                    comp[w] = parts;
                } while (w != u);
                parts++;
            }
        }
    }
    free(start);
    free(to);
    free(edge);
    free(seen);
    free(low);
    free(held);
    free(work);
}

static int by_time(const void* a, const void* b) {
    const int* s = (const int*)a;
    const int* t = (const int*)b;
    if (s[0] != t[0]) return s[0] < t[0] ? -1 : 1;
    return s[1] - t[1];
}

static int satisfiable(int n, const int* inside, int fixed, int* tail, int* head, int* comp) {
    int m = fixed;
    for (int v = 0; v < 2 * n; v++)
        if (!inside[v]) {
            tail[m] = v;
            head[m++] = v ^ 1;
        }
    components(2 * n, m, tail, head, comp);
    for (int i = 0; i < n; i++)
        if (comp[2 * i] == comp[2 * i + 1]) return 0;
    return 1;
}

/* times holds x y of each actor; bans holds m groups a p b q. Return the smallest spread, or -1. */
int closest_call_times(int n, const int* times, int m, const int* bans) {
    int* points = (int*)malloc(4 * n * sizeof(int));
    for (int v = 0; v < 2 * n; v++) {
        points[2 * v] = times[v];
        points[2 * v + 1] = v;
    }
    qsort(points, 2 * n, 2 * sizeof(int), by_time);
    int fixed = 2 * m;
    int* tail = (int*)malloc((fixed + 2 * n) * sizeof(int));
    int* head = (int*)malloc((fixed + 2 * n) * sizeof(int));
    int e = 0;
    for (int i = 0; i < m; i++) {
        int first = 2 * bans[4 * i] + bans[4 * i + 1] - 3, second = 2 * bans[4 * i + 2] + bans[4 * i + 3] - 3;
        tail[e] = first;
        head[e++] = second ^ 1;
        tail[e] = second;
        head[e++] = first ^ 1;
    }
    int* inside = (int*)calloc(2 * n, sizeof(int));
    int* open_count = (int*)calloc(n, sizeof(int));
    int* comp = (int*)malloc(2 * n * sizeof(int));
    int present = 0, best = -1, left = 0;
    for (int k = 0; k < 2 * n; k++) {
        int value = points[2 * k], v = points[2 * k + 1];
        inside[v] = 1;
        if (++open_count[v / 2] == 1) present++;
        while (present == n && satisfiable(n, inside, fixed, tail, head, comp)) {
            int start = points[2 * left], u = points[2 * left + 1];
            if (best < 0 || value - start < best) best = value - start;
            left++;
            inside[u] = 0;
            if (--open_count[u / 2] == 0) present--;
        }
    }
    free(points);
    free(tail);
    free(head);
    free(inside);
    free(open_count);
    free(comp);
    return best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* times = (int*)malloc(2 * n * sizeof(int));
    int* bans = (int*)malloc((4 * m + 1) * sizeof(int));
    for (int i = 0; i < 2 * n; i++) scanf("%d", &times[i]);
    for (int i = 0; i < 4 * m; i++) scanf("%d", &bans[i]);
    printf("%d\n", closest_call_times(n, times, m, bans));
    free(times);
    free(bans);
    return 0;
}
