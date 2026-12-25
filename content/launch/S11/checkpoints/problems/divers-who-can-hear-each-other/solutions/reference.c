#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int d, s, v;
} Item;
static int tree[40005], dist_to[40005];
static Item kept[40005], waiting[40005];

static int by_d(const void* x, const void* y) {
    return ((const Item*)y)->d - ((const Item*)x)->d;
}

static int by_s(const void* x, const void* y) {
    return ((const Item*)y)->s - ((const Item*)x)->s;
}

static void process(const int* nodes, int count, const int* r, int* result, int sign) {
    int k = 0, top = 0;
    for (int i = 0; i < count; i++) {
        int v = nodes[i];
        if (r[v - 1] >= dist_to[v]) {
            kept[k].d = dist_to[v];
            kept[k].s = r[v - 1] - dist_to[v];
            kept[k].v = v;
            waiting[k] = kept[k];
            k++;
            if (dist_to[v] + 1 > top) top = dist_to[v] + 1;
        }
    }
    qsort(kept, k, sizeof(Item), by_d);
    qsort(waiting, k, sizeof(Item), by_s);
    memset(tree, 0, (top + 1) * sizeof(int));
    int p = 0;
    for (int q = 0; q < k; q++) {
        while (p < k && waiting[p].s >= kept[q].d) {
            for (int i = waiting[p].d + 1; i <= top; i += i & -i) tree[i]++;
            p++;
        }
        int got = 0;
        for (int i = kept[q].s + 1 < top ? kept[q].s + 1 : top; i > 0; i -= i & -i) got += tree[i];
        result[kept[q].v - 1] += sign * got;
    }
}

void count_partners(int n, const int* a, const int* b, const int* r, int* result) {
    static int head[40005], next_edge[80010], to[80010], parent[40005], size_of[40005], entries[40005], order[40005];
    static char removed[40005];
    int edges = 0;
    for (int v = 0; v <= n; v++) head[v] = -1;
    for (int i = 0; i < n - 1; i++) {
        to[edges] = b[i];
        next_edge[edges] = head[a[i]];
        head[a[i]] = edges++;
        to[edges] = a[i];
        next_edge[edges] = head[b[i]];
        head[b[i]] = edges++;
    }
    for (int i = 0; i < n; i++) result[i] = 0;
    int pending = 0;
    entries[pending++] = 1;
    while (pending > 0) {
        int start = entries[--pending];
        parent[start] = 0;
        order[0] = start;
        int total = 1;
        for (int i = 0; i < total; i++) {
            int x = order[i];
            for (int e = head[x]; e >= 0; e = next_edge[e]) {
                int y = to[e];
                if (y != parent[x] && !removed[y]) {
                    parent[y] = x;
                    order[total++] = y;
                }
            }
        }
        for (int i = 0; i < total; i++) size_of[order[i]] = 1;
        int middle = 0;
        for (int i = total - 1; i >= 0; i--) {
            int x = order[i];
            if (middle == 0 && 2 * size_of[x] >= total) middle = x;
            if (parent[x]) size_of[parent[x]] += size_of[x];
        }
        removed[middle] = 1;
        dist_to[middle] = 0;
        order[0] = middle;
        int filled = 1;
        for (int e = head[middle]; e >= 0; e = next_edge[e]) {
            int first = to[e];
            if (removed[first]) continue;
            int begin = filled;
            order[filled++] = first;
            parent[first] = middle;
            dist_to[first] = 1;
            for (int i = begin; i < filled; i++) {
                int x = order[i];
                for (int f = head[x]; f >= 0; f = next_edge[f]) {
                    int y = to[f];
                    if (y != parent[x] && !removed[y]) {
                        parent[y] = x;
                        dist_to[y] = dist_to[x] + 1;
                        order[filled++] = y;
                    }
                }
            }
            process(order + begin, filled - begin, r, result, -1);
            entries[pending++] = first;
        }
        process(order, filled, r, result, 1);
        result[middle - 1]--;
    }
}

static int reaches[40005], ends_a[40005], ends_b[40005], answers[40005];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &reaches[i]);
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &ends_a[i], &ends_b[i]);
    count_partners(n, ends_a, ends_b, reaches, answers);
    for (int i = 0; i < n; i++) printf("%d ", answers[i]);
    printf("\n");
    return 0;
}
