#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int top_of(int* root, int x) {
    while (root[x] != x) x = root[x] = root[root[x]];
    return x;
}
typedef struct { int a, b, c; } Cable;
static int cheaper(const void* p, const void* q) {
    int u = ((const Cable*)p)->c, v = ((const Cable*)q)->c;
    return u < v ? -1 : (u > v ? 1 : 0);
}
static int rising(const void* p, const void* q) { return *(const int*)p - *(const int*)q; }

void cable_costs(int n, int m, const int* a, const int* b, const int* c, int q, const int* start, const int* lockers, long long* answers) {
    int* root = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)calloc(n + 1, sizeof(int));
    int* last = (int*)malloc((n + 1) * sizeof(int));
    int* gap = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i <= n; i++) root[i] = last[i] = i;
    Cable* cables = (Cable*)malloc((m + 1) * sizeof(Cable));
    for (int j = 0; j < m; j++) {
        cables[j].a = a[j];
        cables[j].b = b[j];
        cables[j].c = c[j];
    }
    qsort(cables, m, sizeof(Cable), cheaper);
    long long tree = 0;
    for (int j = 0; j < m; j++) {
        int x = top_of(root, cables[j].a), y = top_of(root, cables[j].b);
        if (x == y) continue;
        tree += cables[j].c;
        nxt[last[x]] = y;
        gap[last[x]] = cables[j].c;
        last[x] = last[y];
        root[y] = x;
    }
    int* place = (int*)calloc(n + 1, sizeof(int));
    int* table[16];
    for (int level = 0; level < 16; level++) table[level] = (int*)calloc(n, sizeof(int));
    int at = 0;
    for (int x = top_of(root, 1); x; x = nxt[x]) {
        place[x] = at;
        table[0][at++] = gap[x];
    }
    for (int level = 1; (1 << level) <= n; level++) {
        int half = 1 << (level - 1);
        for (int i = 0; i + 2 * half <= n; i++)
            table[level][i] = table[level - 1][i] > table[level - 1][i + half] ? table[level - 1][i] : table[level - 1][i + half];
    }
    int* spots = (int*)malloc(n * sizeof(int));
    for (int d = 0; d < q; d++) {
        int k = start[d + 1] - start[d];
        for (int i = 0; i < k; i++) spots[i] = place[lockers[start[d] + i]];
        qsort(spots, k, sizeof(int), rising);
        long long saved = 0;
        for (int i = 1; i < k; i++) {
            int left = spots[i - 1], right = spots[i];
            int level = 31 - __builtin_clz(right - left);
            int u = table[level][left], v = table[level][right - (1 << level)];
            saved += u > v ? u : v;
        }
        answers[d] = tree - saved;
    }
    for (int level = 0; level < 16; level++) free(table[level]);
    free(spots);
    free(place);
    free(cables);
    free(root);
    free(nxt);
    free(last);
    free(gap);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    int* c = (int*)malloc((m + 1) * sizeof(int));
    for (int j = 0; j < m; j++) scanf("%d %d %d", &a[j], &b[j], &c[j]);
    int* start = (int*)calloc(q + 1, sizeof(int));
    int* lockers = (int*)malloc(20005 * sizeof(int));
    long long* answers = (long long*)malloc(q * sizeof(long long));
    for (int d = 0; d < q; d++) {
        int k;
        scanf("%d", &k);
        start[d + 1] = start[d] + k;
        for (int i = start[d]; i < start[d + 1]; i++) scanf("%d", &lockers[i]);
    }
    cable_costs(n, m, a, b, c, q, start, lockers, answers);
    for (int d = 0; d < q; d++) printf("%lld\n", answers[d]);
    free(a);
    free(b);
    free(c);
    free(start);
    free(lockers);
    free(answers);
    return 0;
}
