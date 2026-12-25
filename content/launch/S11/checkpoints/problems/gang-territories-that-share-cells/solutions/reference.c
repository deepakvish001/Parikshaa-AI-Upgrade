#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *up, *depth_of, *head_of;

static int meet(int a, int b) {
    while (head_of[a] != head_of[b]) {
        if (depth_of[head_of[a]] < depth_of[head_of[b]]) { int t = a; a = b; b = t; }
        a = up[head_of[a]];
    }
    return depth_of[a] < depth_of[b] ? a : b;
}

static int by_key(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}
/* eu[i] - ev[i] are the corridors; gang g has len[g] cells in gang[g]. */
long long clashing_pairs(int n, const int* eu, const int* ev, int m, const int* len, int** gang) {
    int* start = malloc((n + 1) * sizeof(int));
    int* next = malloc(2 * n * sizeof(int));
    int* to = malloc(2 * n * sizeof(int));
    memset(start, -1, (n + 1) * sizeof(int));
    int used = 0;
    for (int i = 0; i < n - 1; i++) {
        to[used] = ev[i]; next[used] = start[eu[i]]; start[eu[i]] = used++;
        to[used] = eu[i]; next[used] = start[ev[i]]; start[ev[i]] = used++;
    }
    up = calloc(n + 1, sizeof(int));
    depth_of = calloc(n + 1, sizeof(int));
    head_of = calloc(n + 1, sizeof(int));
    int* order = malloc(n * sizeof(int));
    int* size = calloc(n + 1, sizeof(int));
    int* heavy = calloc(n + 1, sizeof(int));
    int* visit = calloc(n + 1, sizeof(int));
    order[0] = 1;
    for (int i = 0, tail = 1; i < n; i++) {
        int u = order[i];
        for (int e = start[u]; e >= 0; e = next[e]) {
            int v = to[e];
            if (v != up[u]) { up[v] = u; depth_of[v] = depth_of[u] + 1; order[tail++] = v; }
        }
    }
    for (int i = n - 1; i > 0; i--) {
        int u = order[i], p = up[u];
        size[u] += 1;
        size[p] += size[u];
        if (!heavy[p] || size[u] > size[heavy[p]]) heavy[p] = u;
    }
    int* todo = malloc(n * sizeof(int));
    todo[0] = 1;
    head_of[1] = 1;
    int height = 1, clock = 0;
    while (height > 0) {
        int u = todo[--height];
        visit[u] = clock++;
        for (int e = start[u]; e >= 0; e = next[e]) {
            int v = to[e];
            if (v != up[u] && v != heavy[u]) { head_of[v] = v; todo[height++] = v; }
        }
        if (heavy[u]) { head_of[heavy[u]] = head_of[u]; todo[height++] = heavy[u]; }
    }
    int* cover = calloc(n + 1, sizeof(int));
    long long* tops = calloc(n + 1, sizeof(long long));
    int* heads = malloc(m * sizeof(int));
    for (int g = 0; g < m; g++) {
        long long* keys = malloc(len[g] * sizeof(long long));
        for (int i = 0; i < len[g]; i++) keys[i] = ((long long)visit[gang[g][i]] << 20) | gang[g][i];
        qsort(keys, len[g], sizeof(long long), by_key);
        int previous = (int)(keys[0] & 0xfffff), top = previous;
        cover[previous]++;
        for (int i = 1; i < len[g]; i++) {
            int cell = (int)(keys[i] & 0xfffff);
            int c = meet(previous, cell);
            cover[cell]++;
            cover[c]--;
            if (depth_of[c] < depth_of[top]) top = c;
            previous = cell;
        }
        cover[up[top]]--;
        tops[top]++;
        heads[g] = top;
        free(keys);
    }
    for (int i = n - 1; i > 0; i--) cover[up[order[i]]] += cover[order[i]];
    long long total = 0;
    for (int g = 0; g < m; g++) total += cover[heads[g]] - 1;
    for (int u = 1; u <= n; u++) total -= tops[u] * (tops[u] - 1) / 2;
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* eu = malloc(n * sizeof(int));
    int* ev = malloc(n * sizeof(int));
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &eu[i], &ev[i]);
    int* len = malloc(m * sizeof(int));
    int** gang = malloc(m * sizeof(int*));
    for (int g = 0; g < m; g++) {
        scanf("%d", &len[g]);
        gang[g] = malloc(len[g] * sizeof(int));
        for (int i = 0; i < len[g]; i++) scanf("%d", &gang[g][i]);
    }
    printf("%lld\n", clashing_pairs(n, eu, ev, m, len, gang));
    return 0;
}
