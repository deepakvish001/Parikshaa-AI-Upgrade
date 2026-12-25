#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long* sort_key;

static int by_key(const void* a, const void* b) {
    long long x = sort_key[*(const int*)a], y = sort_key[*(const int*)b];
    return (x > y) - (x < y);
}

static int find_head(int* head, int x) {
    while (head[x] != x) x = head[x] = head[head[x]];
    return x;
}

/* at[t] counts from 1. Writes the length for question t into answers[t]. */
void far_echoes(const char* s, int q, const int* at, const int* dist, int* answers) {
    int n = (int)strlen(s);
    int* rk = malloc(n * sizeof(int));
    int* order = malloc(n * sizeof(int));
    int* fresh = malloc(n * sizeof(int));
    sort_key = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) rk[i] = s[i], order[i] = i;
    for (int step = 1;; step *= 2) {
        for (int i = 0; i < n; i++) sort_key[i] = (long long)rk[i] * 100001 + (i + step < n ? rk[i + step] + 1 : 0);
        qsort(order, n, sizeof(int), by_key);
        fresh[order[0]] = 0;
        for (int i = 1; i < n; i++) fresh[order[i]] = fresh[order[i - 1]] + (sort_key[order[i]] != sort_key[order[i - 1]]);
        memcpy(rk, fresh, n * sizeof(int));
        if (rk[order[n - 1]] == n - 1) break;
    }
    int* first = malloc(n * sizeof(int));
    int* follow = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) first[i] = -1;
    int h = 0;
    for (int p = 0; p < n; p++) {
        if (rk[p] == 0) {
            h = 0;
            continue;
        }
        int other = order[rk[p] - 1];
        while (p + h < n && other + h < n && s[p + h] == s[other + h]) h++;
        follow[rk[p]] = first[h];
        first[h] = rk[p];
        if (h) h--;
    }
    int size = 2 * n - 1;
    int* up[18];
    up[0] = malloc(size * sizeof(int));
    int* depth = calloc(size, sizeof(int));
    int* low = calloc(size, sizeof(int));
    int* high = calloc(size, sizeof(int));
    int* head = malloc(n * sizeof(int));
    int* top = malloc(n * sizeof(int));
    int* parent = up[0];
    for (int i = 0; i < size; i++) parent[i] = i;
    for (int p = 0; p < n; p++) low[rk[p]] = high[rk[p]] = p;
    for (int i = 0; i < n; i++) head[i] = top[i] = i;
    int node = n;
    for (int common = n - 1; common >= 0; common--) {
        for (int r = first[common]; r >= 0; r = follow[r]) {
            int a = find_head(head, r - 1), b = find_head(head, r);
            int x = top[a], y = top[b];
            parent[x] = parent[y] = node;
            depth[node] = common;
            low[node] = low[x] < low[y] ? low[x] : low[y];
            high[node] = high[x] > high[y] ? high[x] : high[y];
            head[b] = a;
            top[a] = node;
            node++;
        }
    }
    int levels = 1;
    while ((1 << levels) <= size) {
        up[levels] = malloc(size * sizeof(int));
        for (int v = 0; v < size; v++) up[levels][v] = up[levels - 1][up[levels - 1][v]];
        levels++;
    }
    int root = size - 1;
    for (int t = 0; t < q; t++) {
        int i = at[t] - 1, left = i - dist[t], right = i + dist[t];
        answers[t] = 0;
        if (low[root] > left && high[root] < right) continue;
        int v = rk[i];
        for (int bit = levels - 1; bit >= 0; bit--) {
            int w = up[bit][v];
            if (low[w] > left && high[w] < right) v = w;
        }
        answers[t] = depth[parent[v]];
    }
}

int main(void) {
    static char s[100005];
    int q;
    if (scanf("%100000s %d", s, &q) != 2) return 0;
    int* at = malloc(q * sizeof(int));
    int* dist = malloc(q * sizeof(int));
    int* answers = calloc(q, sizeof(int));
    for (int t = 0; t < q; t++) scanf("%d %d", &at[t], &dist[t]);
    far_echoes(s, q, at, dist, answers);
    for (int t = 0; t < q; t++) printf("%d\n", answers[t]);
    return 0;
}
