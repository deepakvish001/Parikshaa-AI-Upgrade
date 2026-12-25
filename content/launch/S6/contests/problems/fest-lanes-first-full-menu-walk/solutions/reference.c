#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int find_root(int* up, int x) {
    while (up[x] != x) {
        up[x] = up[up[x]];
        x = up[x];
    }
    return x;
}
/* each region keeps its kinds in a list; seen is a hash set of (region, kind) pairs */
#define SLOTS (1 << 22)
static long long table[SLOTS];
static int add_pair(long long key) {
    unsigned long long h = ((unsigned long long)key * 11400714819323198485ULL) >> 42;
    while (table[h]) {
        if (table[h] == key) return 0;
        h = (h + 1) & (SLOTS - 1);
    }
    table[h] = key;
    return 1;
}
/* kind[i] for stalls 1..n, lane j joins a[j] and b[j] (j = 0..m-1). Returns the number of opened lanes or -1. */
int first_lane(int n, int k, int m, const int* kind, const int* a, const int* b) {
    if (k == 1) return 0;
    int* up = (int*)malloc((n + 1) * sizeof(int));
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* tail = (int*)malloc((n + 1) * sizeof(int));
    int* size = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 1; i <= n; i++) {
        up[i] = i;
        head[i] = tail[i] = i; /* node i carries kind[i] */
        next[i] = 0;
        size[i] = 1;
        add_pair((long long)i * 100000 + kind[i]);
    }
    int answer = -1;
    for (int j = 0; j < m && answer < 0; j++) {
        int x = find_root(up, a[j]), y = find_root(up, b[j]);
        if (x == y) continue;
        if (size[x] < size[y]) {
            int t = x;
            x = y;
            y = t;
        }
        up[y] = x;
        for (int node = head[y]; node;) {
            int after = next[node];
            if (add_pair((long long)x * 100000 + kind[node])) {
                next[tail[x]] = node;
                tail[x] = node;
                next[node] = 0;
                size[x]++;
            }
            node = after;
        }
        if (size[x] == k) answer = j + 1;
    }
    free(up);
    free(head);
    free(tail);
    free(size);
    free(next);
    return answer;
}

int main(void) {
    int n, k, m;
    if (scanf("%d %d %d", &n, &k, &m) != 3) return 0;
    int* kind = (int*)calloc(n + 1, sizeof(int));
    int* a = (int*)calloc(m + 1, sizeof(int));
    int* b = (int*)calloc(m + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &kind[i]);
    for (int j = 0; j < m; j++) scanf("%d %d", &a[j], &b[j]);
    printf("%d\n", first_lane(n, k, m, kind, a, b));
    free(kind);
    free(a);
    free(b);
    return 0;
}
