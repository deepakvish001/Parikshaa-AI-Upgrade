#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Pair i is u[i], v[i] with the number w[i]. Writes the circle, leader first; returns its size. */
int circle_with_leader(int n, int k, int m, const int* u, const int* v, const int* w, int* circle) {
    int* start = (int*)calloc(n + 2, sizeof(int));
    int* to = (int*)malloc(2 * m * sizeof(int));
    int* num = (int*)malloc(2 * m * sizeof(int));
    int* pos = (int*)malloc((n + 2) * sizeof(int));
    int* depth = (int*)malloc((n + 1) * sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* total = (int*)calloc(n + 1, sizeof(int));
    int* path = (int*)malloc((n + 1) * sizeof(int));
    int* who = (int*)calloc(k, sizeof(int));
    int* mark = (int*)calloc(k, sizeof(int));
    for (int i = 0; i < m; i++) {
        start[u[i] + 1]++;
        start[v[i] + 1]++;
    }
    for (int i = 1; i <= n + 1; i++) start[i] += start[i - 1];
    for (int i = 0; i <= n + 1; i++) pos[i] = start[i];
    for (int i = 0; i < m; i++) {
        num[pos[u[i]]] = w[i];
        to[pos[u[i]]++] = v[i];
        num[pos[v[i]]] = w[i];
        to[pos[v[i]]++] = u[i];
    }
    for (int i = 0; i <= n; i++) {
        pos[i] = start[i];
        depth[i] = -1;
    }
    for (int root = 1; root <= n; root++) {
        if (depth[root] >= 0) continue;
        int held = 0;
        depth[root] = 0;
        path[held++] = root;
        while (held > 0) {
            int x = path[held - 1];
            if (pos[x] < start[x + 1]) {
                int e = pos[x]++, y = to[e];
                if (depth[y] < 0) {
                    depth[y] = depth[x] + 1;
                    parent[y] = x;
                    total[y] = (total[x] + num[e]) % k;
                    path[held++] = y;
                }
            } else {
                held--;
            }
        }
    }
    int size = 0;
    for (int x = 1; x <= n && size == 0; x++) {
        for (int e = start[x]; e < start[x + 1]; e++) {
            int y = to[e], r = total[y];
            if (depth[y] > depth[x]) continue;
            if (mark[r] == x) {
                int a = who[r], b = y;
                if (depth[a] < depth[b]) {
                    a = y;
                    b = who[r];
                }
                circle[size++] = x;
                for (; a != b; a = parent[a]) circle[size++] = a;
                circle[size++] = b;
                break;
            }
            mark[r] = x;
            who[r] = y;
        }
    }
    free(start);
    free(to);
    free(num);
    free(pos);
    free(depth);
    free(parent);
    free(total);
    free(path);
    free(who);
    free(mark);
    return size;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int* u = (int*)malloc(m * sizeof(int));
    int* v = (int*)malloc(m * sizeof(int));
    int* w = (int*)malloc(m * sizeof(int));
    int* circle = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    int size = circle_with_leader(n, k, m, u, v, w, circle);
    printf("%d\n", size);
    for (int i = 0; i < size; i++) printf("%d ", circle[i]);
    printf("\n");
    free(u);
    free(v);
    free(w);
    free(circle);
    return 0;
}
