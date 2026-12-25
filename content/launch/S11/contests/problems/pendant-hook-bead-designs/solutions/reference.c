#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int size; const int* data; int bead; } Key;

static int by_key(const void* x, const void* y) {
    const Key* a = x;
    const Key* b = y;
    if (a->size != b->size) return a->size < b->size ? -1 : 1;
    for (int i = 0; i < a->size; i++)
        if (a->data[i] != b->data[i]) return a->data[i] < b->data[i] ? -1 : 1;
    return 0;
}

static int by_int(const void* x, const void* y) {
    int a = *(const int*)x, b = *(const int*)y;
    return (a > b) - (a < b);
}
/* colour[i] is the colour of bead i + 1; wire i joins from[i] and to[i]. Writes the two answers. */
void hook_designs(int n, const int* colour, const int* from, const int* to, int* looks, int* alone) {
    int m = n + 1;
    int* start = calloc(m + 2, sizeof(int));
    int* degree = calloc(m, sizeof(int));
    for (int i = 0; i < n - 1; i++) {
        degree[from[i]]++;
        degree[to[i]]++;
    }
    start[0] = 0;
    start[1] = 2;
    for (int v = 1; v <= n; v++) start[v + 1] = start[v] + degree[v];
    int* fill = calloc(m, sizeof(int));
    int* near = calloc(2 * n + 4, sizeof(int));
    for (int i = 0; i < n - 1; i++) {
        near[start[from[i]] + fill[from[i]]++] = to[i];
        near[start[to[i]] + fill[to[i]]++] = from[i];
    }
    int* queue = malloc(m * sizeof(int));
    int head = 0, tail = 0;
    for (int v = 1; v <= n; v++)
        if (degree[v] <= 1) queue[tail++] = v;
    int left = n;
    while (left > 2) {
        int end = tail;
        left -= end - head;
        for (; head < end; head++) {
            int v = queue[head];
            for (int k = start[v]; k < start[v + 1]; k++)
                if (--degree[near[k]] == 1) queue[tail++] = near[k];
        }
    }
    int root = queue[head];
    int degree_root = 0;
    if (tail - head == 2) {
        int a = queue[head], b = queue[head + 1];
        root = 0;
        for (int k = start[a]; k < start[a + 1]; k++)
            if (near[k] == b) near[k] = 0;
        for (int k = start[b]; k < start[b + 1]; k++)
            if (near[k] == a) near[k] = 0;
        near[0] = a;
        near[1] = b;
        degree_root = 2;
    }
    int* parent = malloc(m * sizeof(int));
    int* order = malloc(m * sizeof(int));
    int count = 1;
    order[0] = root;
    parent[root] = -1;
    for (int i = 0; i < count; i++) {
        int v = order[i];
        int first = start[v];
        int last = v == 0 ? degree_root : start[v + 1];
        for (int k = first; k < last; k++)
            if (near[k] != parent[v]) {
                parent[near[k]] = v;
                order[count++] = near[k];
            }
    }
    /* parts are numbered level by level of their height, so children are done first */
    int* height = calloc(m, sizeof(int));
    for (int i = count - 1; i > 0; i--) {
        int v = order[i];
        if (height[v] + 1 > height[parent[v]]) height[parent[v]] = height[v] + 1;
    }
    int* level = calloc(m + 2, sizeof(int));
    int* sorted = malloc(m * sizeof(int));
    for (int i = 0; i < count; i++) level[height[order[i]] + 1]++;
    for (int h = 1; h <= m; h++) level[h] += level[h - 1];
    int* put = calloc(m + 1, sizeof(int));
    for (int i = 0; i < count; i++) {
        int h = height[order[i]];
        sorted[level[h] + put[h]++] = order[i];
    }
    int* offset = calloc(m + 1, sizeof(int));
    int* size = calloc(m, sizeof(int));
    for (int i = 1; i < count; i++) size[parent[order[i]]]++;
    int total = 0;
    for (int v = 0; v < m; v++) {
        offset[v] = total;
        total += size[v] + 1;
    }
    int* data = malloc((total + 1) * sizeof(int));
    int* used = calloc(m, sizeof(int));
    int* part = calloc(m, sizeof(int));
    Key* keys = malloc(m * sizeof(Key));
    int next = 0;
    for (int h = 0; h < m; h++) {
        int first = level[h], last = level[h + 1];
        if (first == last) continue;
        for (int i = first; i < last; i++) {
            int v = sorted[i];
            data[offset[v]] = v ? colour[v - 1] : 0;
            qsort(data + offset[v] + 1, used[v], sizeof(int), by_int);
            keys[i - first] = (Key){used[v] + 1, data + offset[v], v};
        }
        qsort(keys, last - first, sizeof(Key), by_key);
        for (int i = 0; i < last - first; i++) {
            if (i == 0 || by_key(&keys[i - 1], &keys[i]) != 0) next++;
            int v = keys[i].bead;
            part[v] = next;
            if (v != root) data[offset[parent[v]] + 1 + used[parent[v]]++] = next;
        }
    }
    /* final numbers, depth by depth: equal (parent's number, own part) get equal numbers */
    int* look = calloc(m, sizeof(int));
    int* depth = calloc(m, sizeof(int));
    for (int i = 1; i < count; i++) depth[order[i]] = depth[parent[order[i]]] + 1;
    int* pairs = malloc(2 * m * sizeof(int));
    int numbers = 0;
    for (int first = 1; first < count;) {
        int last = first;
        while (last < count && depth[order[last]] == depth[order[first]]) last++;
        for (int i = first; i < last; i++) {
            int v = order[i];
            pairs[2 * (i - first)] = look[parent[v]];
            pairs[2 * (i - first) + 1] = part[v];
            keys[i - first] = (Key){2, pairs + 2 * (i - first), v};
        }
        qsort(keys, last - first, sizeof(Key), by_key);
        for (int i = 0; i < last - first; i++) {
            if (i == 0 || by_key(&keys[i - 1], &keys[i]) != 0) numbers++;
            look[keys[i].bead] = numbers;
        }
        first = last;
    }
    int* times = calloc(numbers + 1, sizeof(int));
    for (int v = 1; v <= n; v++) times[look[v]]++;
    *looks = 0;
    *alone = 0;
    for (int i = 0; i <= numbers; i++) {
        if (times[i] > 0) (*looks)++;
        if (times[i] == 1) (*alone)++;
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* colour = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &colour[i]);
    int* from = malloc(n * sizeof(int));
    int* to = malloc(n * sizeof(int));
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &from[i], &to[i]);
    int looks, alone;
    hook_designs(n, colour, from, to, &looks, &alone);
    printf("%d %d\n", looks, alone);
    return 0;
}
