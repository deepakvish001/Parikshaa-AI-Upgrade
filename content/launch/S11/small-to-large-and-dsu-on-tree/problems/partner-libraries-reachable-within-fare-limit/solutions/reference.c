#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int u, v, w; } Link;
typedef struct { int w, id; } Ask;
#define CAP (1 << 21)
static long long hkey[CAP];
static int hval[CAP];
static int* slot(long long key) {
    unsigned long long h = ((unsigned long long)key * 0x9E3779B97F4A7C15ULL) >> 43;
    while (hkey[h] != 0 && hkey[h] != key) h = (h + 1) & (CAP - 1);
    hkey[h] = key;
    return &hval[h];
}
static int findRoot(int* root, int x) {
    while (root[x] != x) { root[x] = root[root[x]]; x = root[x]; }
    return x;
}
static int byFare(const void* a, const void* b) { return ((const Link*)a)->w - ((const Link*)b)->w; }
static int byLimit(const void* a, const void* b) { return ((const Ask*)a)->w - ((const Ask*)b)->w; }
/* subject and language are 1-indexed; writes one count for every limit into answer. */
void partner_pairs(int n, int m, int q, const int* subject, const int* language, int (*raw)[3], const int* limit, long long* answer) {
    long long side = n + 1;
    int* root = (int*)malloc((n + 1) * sizeof(int));
    int* size = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)calloc(n + 1, sizeof(int));
    int* tail = (int*)malloc((n + 1) * sizeof(int));
    for (int x = 1; x <= n; x++) {
        root[x] = x;
        tail[x] = x;
        size[x] = 1;
        long long base = x * side * side;
        ++*slot(base + subject[x] * side);
        ++*slot(base + language[x]);
        ++*slot(base + subject[x] * side + language[x]);
    }
    Link* links = (Link*)malloc((m + 1) * sizeof(Link));
    for (int j = 0; j < m; j++) { links[j].u = raw[j][0]; links[j].v = raw[j][1]; links[j].w = raw[j][2]; }
    qsort(links, m, sizeof(Link), byFare);
    Ask* order = (Ask*)malloc(q * sizeof(Ask));
    for (int i = 0; i < q; i++) { order[i].w = limit[i]; order[i].id = i; }
    qsort(order, q, sizeof(Ask), byLimit);
    long long total = 0;
    int used = 0;
    for (int k = 0; k < q; k++) {
        while (used < m && links[used].w <= order[k].w) {
            int a = findRoot(root, links[used].u), b = findRoot(root, links[used].v);
            used++;
            if (a == b) continue;
            if (size[a] < size[b]) { int t = a; a = b; b = t; }
            long long base = a * side * side;
            for (int x = b; x != 0; x = next[x])
                total += *slot(base + subject[x] * side) + *slot(base + language[x]) - *slot(base + subject[x] * side + language[x]);
            for (int x = b; x != 0; x = next[x]) {
                ++*slot(base + subject[x] * side);
                ++*slot(base + language[x]);
                ++*slot(base + subject[x] * side + language[x]);
            }
            next[tail[a]] = b;
            tail[a] = tail[b];
            root[b] = a;
            size[a] += size[b];
        }
        answer[order[k].id] = total;
    }
    free(root); free(size); free(next); free(tail); free(links); free(order);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* subject = (int*)calloc(n + 1, sizeof(int));
    int* language = (int*)calloc(n + 1, sizeof(int));
    int (*raw)[3] = malloc((m + 1) * sizeof *raw);
    int* limit = (int*)malloc(q * sizeof(int));
    long long* answer = (long long*)malloc(q * sizeof(long long));
    for (int i = 1; i <= n; i++) scanf("%d", &subject[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &language[i]);
    for (int j = 0; j < m; j++) scanf("%d %d %d", &raw[j][0], &raw[j][1], &raw[j][2]);
    for (int i = 0; i < q; i++) scanf("%d", &limit[i]);
    partner_pairs(n, m, q, subject, language, raw, limit, answer);
    for (int i = 0; i < q; i++) printf("%lld%c", answer[i], i + 1 < q ? ' ' : '\n');
    return 0;
}
