#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int a, b, w, lo, hi; } File;
typedef struct { int claim, days, id; } Ask;
#define TOP 100001
static int by_a(const void* x, const void* y) { return ((const File*)x)->a - ((const File*)y)->a; }
static int by_claim(const void* x, const void* y) { return ((const Ask*)x)->claim - ((const Ask*)y)->claim; }
/* entries[i] = {kind, x, y, z}. Writes urgency and count for each question into best and many; returns how many. */
int urgent_files(int q, int (*entries)[4], int* best, int* many) {
    File* files = (File*)malloc((q + 1) * sizeof(File));
    Ask* asks = (Ask*)malloc((q + 1) * sizeof(Ask));
    int n = 0, m = 0;
    for (int i = 0; i < q; i++) {
        int* e = entries[i];
        if (e[0] == 1) {
            File f = {e[1], e[2], e[3], m, -1};
            files[n++] = f;
        } else if (e[0] == 2) files[e[1] - 1].hi = m;
        else {
            Ask one = {e[1], e[2], m};
            asks[m++] = one;
        }
    }
    int size = 1;
    while (size < m) size *= 2;
    qsort(files, n, sizeof(File), by_a);
    qsort(asks, m, sizeof(Ask), by_claim);
    int* start = (int*)calloc(2 * size + 2, sizeof(int));
    int* fill = (int*)calloc(2 * size + 2, sizeof(int));
    int* pool = NULL;
    for (int pass = 0; pass < 2; pass++) {
        for (int k = 0; k < n; k++) {
            int left = files[k].lo + size, right = (files[k].hi < 0 ? m : files[k].hi) + size;
            for (; left < right; left >>= 1, right >>= 1) {
                if (left & 1) {
                    if (pass) pool[fill[left]++] = k;
                    else start[left + 1]++;
                    left++;
                }
                if (right & 1) {
                    --right;
                    if (pass) pool[fill[right]++] = k;
                    else start[right + 1]++;
                }
            }
        }
        if (!pass) {
            for (int v = 1; v <= 2 * size; v++) start[v + 1] += start[v];
            memcpy(fill, start, (2 * size + 2) * sizeof(int));
            pool = (int*)malloc((start[2 * size] + 1) * sizeof(int));
        }
    }
    /* for every node, the questions under it in claim order */
    int* head = (int*)calloc(2 * size + 2, sizeof(int));
    int* tail = (int*)calloc(2 * size + 2, sizeof(int));
    int depth = 1;
    while ((1 << (depth - 1)) < size) depth++;
    int* list = (int*)malloc(((size_t)m * depth + 1) * sizeof(int));
    for (int k = 0; k < m; k++)
        for (int v = asks[k].id + size; v; v >>= 1) head[v + 1]++;
    for (int v = 1; v <= 2 * size; v++) head[v + 1] += head[v];
    memcpy(tail, head, (2 * size + 2) * sizeof(int));
    for (int k = 0; k < m; k++)
        for (int v = asks[k].id + size; v; v >>= 1) list[tail[v]++] = k;
    for (int i = 0; i < m; i++) best[i] = many[i] = 0;
    static int high[TOP], times[TOP], touched[TOP];
    for (int node = 1; node < 2 * size; node++) {
        if (start[node] == start[node + 1]) continue;
        int p = start[node], used = 0;
        for (int t = head[node]; t < head[node + 1]; t++) {
            Ask one = asks[list[t]];
            while (p < start[node + 1] && files[pool[p]].a <= one.claim) {
                File f = files[pool[p]];
                for (int x = TOP - f.b; x < TOP; x += x & -x) {
                    if (f.w > high[x]) {
                        if (high[x] == 0) touched[used++] = x;
                        high[x] = f.w;
                        times[x] = 1;
                    } else if (f.w == high[x]) times[x]++;
                }
                p++;
            }
            int u = best[one.id], c = many[one.id];
            for (int x = TOP - one.days; x; x &= x - 1) {
                if (high[x] > u) {
                    u = high[x];
                    c = times[x];
                } else if (high[x] == u) c += times[x];
            }
            best[one.id] = u;
            many[one.id] = c;
        }
        for (int k = 0; k < used; k++) high[touched[k]] = times[touched[k]] = 0;
    }
    free(files); free(asks); free(start); free(fill); free(pool); free(head); free(tail); free(list);
    return m;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int (*entries)[4] = calloc(q, sizeof(*entries));
    for (int i = 0; i < q; i++) {
        scanf("%d", &entries[i][0]);
        int need = entries[i][0] == 1 ? 3 : entries[i][0] == 2 ? 1 : 2;
        for (int j = 1; j <= need; j++) scanf("%d", &entries[i][j]);
    }
    int* best = (int*)malloc(q * sizeof(int));
    int* many = (int*)malloc(q * sizeof(int));
    int m = urgent_files(q, entries, best, many);
    for (int i = 0; i < m; i++) printf("%d %d\n", best[i], many[i]);
    free(entries); free(best); free(many);
    return 0;
}
