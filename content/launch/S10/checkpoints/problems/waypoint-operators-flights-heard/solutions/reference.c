#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Airway k joins u[k] and v[k]; flight k goes from s[k] to t[k]. Write the count of waypoint w into answer[w - 1]. */
void heard_flights(int n, const int* u, const int* v, int q, const int* s, const int* t, int* answer) {
    int m = n + 1;
    int* head = (int*)calloc(m, sizeof(int));
    int* to = (int*)calloc(2 * m, sizeof(int));
    int* link = (int*)calloc(2 * m, sizeof(int));
    int edges = 0;
    for (int k = 0; k < n - 1; k++) {
        to[++edges] = v[k], link[edges] = head[u[k]], head[u[k]] = edges;
        to[++edges] = u[k], link[edges] = head[v[k]], head[v[k]] = edges;
    }
    int* parent = (int*)calloc(m, sizeof(int));
    int* depth = (int*)calloc(m, sizeof(int));
    int* order = (int*)calloc(m, sizeof(int));
    order[0] = 1;
    int found = 1;
    for (int k = 0; k < found; k++) {
        int x = order[k];
        for (int e = head[x]; e; e = link[e]) {
            int y = to[e];
            if (y != parent[x]) parent[y] = x, depth[y] = depth[x] + 1, order[found++] = y;
        }
    }
    int* sub = (int*)calloc(m, sizeof(int));
    int* heavy = (int*)calloc(m, sizeof(int));
    int* top = (int*)calloc(m, sizeof(int));
    for (int x = 1; x <= n; x++) sub[x] = 1, top[x] = 1;
    for (int k = n - 1; k > 0; k--) {
        int x = order[k], p = parent[x];
        sub[p] += sub[x];
        if (!heavy[p] || sub[x] > sub[heavy[p]]) heavy[p] = x;
    }
    for (int k = 1; k < n; k++) {
        int x = order[k], p = parent[x];
        top[x] = heavy[p] == x ? top[p] : x;
    }
    int* points = (int*)calloc(m, sizeof(int));
    int* lines = (int*)calloc(m, sizeof(int));
    for (int k = 0; k < q; k++) {
        int a = s[k], b = t[k];
        while (top[a] != top[b]) {
            if (depth[top[a]] < depth[top[b]]) b = parent[top[b]];
            else a = parent[top[a]];
        }
        int meet = depth[a] < depth[b] ? a : b;
        points[s[k]]++, points[t[k]]++, points[meet]--, points[parent[meet]]--;
        lines[s[k]]++, lines[t[k]]++, lines[meet] -= 2;
    }
    for (int k = n - 1; k > 0; k--) {
        int x = order[k];
        points[parent[x]] += points[x];
        lines[parent[x]] += lines[x];
    }
    for (int x = 1; x <= n; x++) answer[x - 1] = points[x];
    for (int k = 1; k < n; k++) {
        int child = order[k], p = parent[child];
        answer[p - 1] += points[child] - lines[child];
        answer[child - 1] += points[p] - lines[child];
    }
    free(head), free(to), free(link), free(parent), free(depth), free(order);
    free(sub), free(heavy), free(top), free(points), free(lines);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* u = (int*)calloc(n, sizeof(int));
    int* v = (int*)calloc(n, sizeof(int));
    int* s = (int*)calloc(q, sizeof(int));
    int* t = (int*)calloc(q, sizeof(int));
    int* answer = (int*)calloc(n, sizeof(int));
    for (int k = 0; k < n - 1; k++) scanf("%d %d", &u[k], &v[k]);
    for (int k = 0; k < q; k++) scanf("%d %d", &s[k], &t[k]);
    heard_flights(n, u, v, q, s, t, answer);
    for (int k = 0; k < n; k++) printf("%d ", answer[k]);
    printf("\n");
    return 0;
}
