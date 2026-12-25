#include <stdio.h>
#include <stdlib.h>

struct Result {
    int time;
    int fouls;
};

int byResult(const void *a, const void *b) {
    const struct Result *x = a;
    const struct Result *y = b;
    if (x->time != y->time) return x->time < y->time ? -1 : 1;
    return (x->fouls > y->fouls) - (x->fouls < y->fouls);
}

size_t edge(const void *base, size_t n, size_t size, const void *key, int (*cmp)(const void *, const void *), int past) {
    const char *bytes = base;
    size_t lo = 0, hi = n;
    const char *hit = bsearch(key, base, n, size, cmp);
    if (hit != NULL) {
        size_t at = (size_t)(hit - bytes) / size;
        if (past) {
            while (at < n && cmp(bytes + at * size, key) == 0) at++;
        } else {
            while (at > 0 && cmp(bytes + (at - 1) * size, key) == 0) at--;
        }
        return at;
    }
    while (lo < hi) {
        size_t mid = lo + (hi - lo) / 2;
        int c = cmp(bytes + mid * size, key);
        if (c < 0 || (past && c == 0)) lo = mid + 1;
        else hi = mid;
    }
    return lo;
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
