#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SLOTS (1 << 22)
static unsigned long long keys[SLOTS];

/* returns 1 when (bag, x) is stored; with put != 0 it is stored afterwards */
static int look(int bag, int x, int put) {
    unsigned long long key = ((unsigned long long)bag << 32) | (unsigned int)x;
    unsigned int at = (unsigned int)((key * 0x9E3779B97F4A7C15ULL) >> 42);
    while (keys[at]) {
        if (keys[at] == key) return 1;
        at = (at + 1) & (SLOTS - 1);
    }
    if (put) keys[at] = key;
    return 0;
}

/* parent[i] and num[i] are for sections 1..n. Write the answer of section i into answer[i - 1]. */
void range_counts(int n, const int* parent, const int* num, int* answer) {
    int limit = n * 20 + 5;
    int* value = (int*)malloc(limit * sizeof(int));
    int* link = (int*)malloc(limit * sizeof(int));
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* held = (int*)calloc(n + 1, sizeof(int));
    int* ranges = (int*)calloc(n + 1, sizeof(int));
    int* id = (int*)malloc((n + 1) * sizeof(int));
    int used = 1;
    for (int v = 0; v <= n; v++) id[v] = v;
#define ADD(v, x) \
    do { \
        int y_ = (x); \
        if (!look(id[v], y_, 0)) { \
            ranges[v] += 1 - look(id[v], y_ - 1, 0) - look(id[v], y_ + 1, 0); \
            look(id[v], y_, 1); \
            value[used] = y_; \
            link[used] = head[v]; \
            head[v] = used++; \
            held[v]++; \
        } \
    } while (0)
    for (int v = n; v >= 1; v--) {
        ADD(v, num[v]);
        answer[v - 1] = ranges[v];
        if (v == 1) break;
        int p = parent[v];
        if (held[v] > held[p]) {
            int t;
            t = id[v]; id[v] = id[p]; id[p] = t;
            t = head[v]; head[v] = head[p]; head[p] = t;
            t = held[v]; held[v] = held[p]; held[p] = t;
            t = ranges[v]; ranges[v] = ranges[p]; ranges[p] = t;
        }
        for (int e = head[v]; e; e = link[e]) ADD(p, value[e]);
    }
    free(value); free(link); free(head); free(held); free(ranges); free(id);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* num = (int*)calloc(n + 1, sizeof(int));
    int* answer = (int*)calloc(n, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &num[i]);
    range_counts(n, parent, num, answer);
    for (int i = 0; i < n; i++) printf("%d ", answer[i]);
    printf("\n");
    return 0;
}
