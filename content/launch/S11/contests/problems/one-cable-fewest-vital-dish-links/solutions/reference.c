#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* dish: the k dish rooms; u[i], v[i]: cable i. Returns the smallest number of vital cables. */
int vital_links(int n, int m, int k, const int* dish, const int* u, const int* v) {
    int* first = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc(2 * m * sizeof(int));
    int* to = (int*)malloc(2 * m * sizeof(int));
    for (int i = 0; i <= n; i++) first[i] = -1;
    for (int i = 0; i < m; i++) {
        to[2 * i] = v[i];
        next[2 * i] = first[u[i]];
        first[u[i]] = 2 * i;
        to[2 * i + 1] = u[i];
        next[2 * i + 1] = first[v[i]];
        first[v[i]] = 2 * i + 1;
    }
    int* below = (int*)calloc(n + 1, sizeof(int));
    int* disc = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* far = (int*)calloc(n + 1, sizeof(int));
    int* via = (int*)calloc(n + 1, sizeof(int));
    int* st = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < k; i++) below[dish[i]] = 1;
    int timer = 1, total = 0, longest = 0, size = 1;
    disc[1] = low[1] = 1;
    via[1] = -1;
    st[0] = 1;
    while (size > 0) {
        int x = st[size - 1];
        int e = first[x];
        if (e >= 0) {
            first[x] = next[e];
            int y = to[e];
            if (e / 2 == via[x]) continue;
            if (!disc[y]) {
                disc[y] = low[y] = ++timer;
                via[y] = e / 2;
                st[size++] = y;
            } else if (disc[y] < low[x]) low[x] = disc[y];
            continue;
        }
        size--;
        if (size == 0) break;
        int p = st[size - 1];
        below[p] += below[x];
        if (low[x] < low[p]) low[p] = low[x];
        int w = low[x] > disc[p] && below[x] > 0 && below[x] < k;
        total += w;
        if (far[p] + far[x] + w > longest) longest = far[p] + far[x] + w;
        if (far[x] + w > far[p]) far[p] = far[x] + w;
    }
    return total - longest;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int* dish = (int*)malloc(k * sizeof(int));
    for (int i = 0; i < k; i++) scanf("%d", &dish[i]);
    int* u = (int*)malloc(m * sizeof(int));
    int* v = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    printf("%d\n", vital_links(n, m, k, dish, u, v));
    return 0;
}
