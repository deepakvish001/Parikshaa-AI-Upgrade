#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define NONE 1000000000
typedef struct {
    int left, right, low;
} Node;
static Node t[2000000];
static int used = 0;

int insert(int id, int lo, int hi, int pos, int d) {
    if (!id) {
        id = ++used;
        t[id].low = NONE;
    }
    if (d < t[id].low) t[id].low = d;
    if (lo == hi) return id;
    int mid = (lo + hi) / 2;
    if (pos <= mid) t[id].left = insert(t[id].left, lo, mid, pos, d);
    else t[id].right = insert(t[id].right, mid + 1, hi, pos, d);
    return id;
}

int lowest(int id, int lo, int hi, int from, int to) {
    if (!id || to < lo || hi < from) return NONE;
    if (from <= lo && hi <= to) return t[id].low;
    int mid = (lo + hi) / 2;
    int a = lowest(t[id].left, lo, mid, from, to), b = lowest(t[id].right, mid + 1, hi, from, to);
    return a < b ? a : b;
}

int join(int a, int b) {
    if (!a || !b) return a + b;
    if (t[b].low < t[a].low) t[a].low = t[b].low;
    t[a].left = join(t[a].left, t[b].left);
    t[a].right = join(t[a].right, t[b].right);
    return a;
}

int lower(const int* vals, int size, long long x) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (vals[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* f[1..n] are the frequencies and parent[2..n] the parents. Write the value of module v into answer[v - 1]. */
void closest_clash(int n, int k, const int* f, const int* parent, int* answer) {
    int* vals = (int*)malloc(n * sizeof(int));
    memcpy(vals, f + 1, n * sizeof(int));
    qsort(vals, n, sizeof(int), by_value);
    int size = 0;
    for (int i = 0; i < n; i++)
        if (size == 0 || vals[size - 1] != vals[i]) vals[size++] = vals[i];
    int m = n + 1;
    int* depth = (int*)calloc(m, sizeof(int));
    int* rank_of = (int*)calloc(m, sizeof(int));
    int* from = (int*)calloc(m, sizeof(int));
    int* to = (int*)calloc(m, sizeof(int));
    int* best = (int*)calloc(m, sizeof(int));
    int* root = (int*)calloc(m, sizeof(int));
    int* head = (int*)calloc(m, sizeof(int));
    int* tail = (int*)calloc(m, sizeof(int));
    int* count = (int*)calloc(m, sizeof(int));
    int* next = (int*)calloc(m, sizeof(int));
    for (int v = 2; v <= n; v++) depth[v] = depth[parent[v]] + 1;
    for (int v = 1; v <= n; v++) {
        long long code = f[v];
        best[v] = NONE;
        rank_of[v] = lower(vals, size, code);
        from[v] = lower(vals, size, code - k);
        to[v] = lower(vals, size, code + k + 1) - 1;
    }
    for (int v = n; v >= 1; v--) {
        int own = lowest(root[v], 0, size - 1, from[v], to[v]);
        if (own < NONE && own - depth[v] < best[v]) best[v] = own - depth[v];
        root[v] = insert(root[v], 0, size - 1, rank_of[v], depth[v]);
        next[v] = head[v];
        head[v] = v;
        if (count[v] == 0) tail[v] = v;
        count[v]++;
        int p = parent[v];
        if (p == 0) continue;
        if (count[p] < count[v]) {
            int s = head[p]; head[p] = head[v]; head[v] = s;
            s = tail[p]; tail[p] = tail[v]; tail[v] = s;
            s = count[p]; count[p] = count[v]; count[v] = s;
            s = root[p]; root[p] = root[v]; root[v] = s;
        }
        int value = best[p] < best[v] ? best[p] : best[v];
        for (int x = head[v]; x != 0; x = next[x]) {
            int other = lowest(root[p], 0, size - 1, from[x], to[x]);
            if (other < NONE && depth[x] + other - 2 * depth[p] < value) value = depth[x] + other - 2 * depth[p];
        }
        best[p] = value;
        root[p] = join(root[p], root[v]);
        if (count[v] > 0) {
            if (count[p] == 0) head[p] = head[v];
            else next[tail[p]] = head[v];
            tail[p] = tail[v];
            count[p] += count[v];
        }
    }
    for (int v = 1; v <= n; v++) answer[v - 1] = best[v] < NONE ? best[v] : -1;
    free(vals); free(depth); free(rank_of); free(from); free(to);
    free(best); free(root); free(head); free(tail); free(count); free(next);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* f = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* answer = (int*)calloc(n, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &f[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    closest_clash(n, k, f, parent, answer);
    for (int i = 0; i < n; i++) printf("%d%c", answer[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
