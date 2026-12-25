#include <stdio.h>
#include <stdlib.h>

struct Result {
    int time;
    int fouls;
};

// write byResult and edge
int byResult(const void *a, const void *b) {
    return 0;
}
size_t edge(const void *base, size_t n, size_t size, const void *key, int (*cmp)(const void *, const void *), int past) {
    return 0;
}

static int longerFirst(const void *a, const void *b) {
    int x = *(const int *)a;
    int y = *(const int *)b;
    return (x < y) - (x > y);
}

int main(void) {
    static struct Result race[30005];
    static int jump[30005];
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &race[i].time, &race[i].fouls);
    for (int i = 0; i < m; i++) scanf("%d", &jump[i]);
    qsort(race, (size_t)n, sizeof race[0], byResult);
    qsort(jump, (size_t)m, sizeof jump[0], longerFirst);
    while (q--) {
        int kind;
        size_t lo, hi;
        scanf("%d", &kind);
        if (kind == 1) {
            struct Result key;
            scanf("%d %d", &key.time, &key.fouls);
            lo = edge(race, (size_t)n, sizeof race[0], &key, byResult, 0);
            hi = edge(race, (size_t)n, sizeof race[0], &key, byResult, 1);
        } else {
            int key;
            scanf("%d", &key);
            lo = edge(jump, (size_t)m, sizeof jump[0], &key, longerFirst, 0);
            hi = edge(jump, (size_t)m, sizeof jump[0], &key, longerFirst, 1);
        }
        printf("%zu %zu\n", lo, hi - lo);
    }
    return 0;
}
