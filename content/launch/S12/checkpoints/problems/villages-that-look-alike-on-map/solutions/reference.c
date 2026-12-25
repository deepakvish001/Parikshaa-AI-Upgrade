#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const int* key_start;
static const int* key_kids;

static int by_kids(const void* x, const void* y) {
    int a = *(const int*)x, b = *(const int*)y;
    int la = key_start[a + 1] - key_start[a], lb = key_start[b + 1] - key_start[b];
    if (la != lb) return la - lb;
    for (int i = 0; i < la; i++) {
        int p = key_kids[key_start[a] + i], q = key_kids[key_start[b] + i];
        if (p != q) return p - q;
    }
    return 0;
}

static int by_int(const void* x, const void* y) { return *(const int*)x - *(const int*)y; }
/* road i joins u[i] and v[i]. Returns the number of kinds and writes the size of the largest kind. */
int kinds_of_villages(int n, const int* u, const int* v, int* largest_kind) {
    int N = n + 2;
    int* start = (int*)calloc(N + 1, sizeof(int));
    int* fill = (int*)calloc(N + 1, sizeof(int));
    int* to = (int*)malloc(2 * N * sizeof(int));
    int* degree = (int*)calloc(N, sizeof(int));
    for (int i = 0; i < n - 1; i++) degree[u[i]]++, degree[v[i]]++;
    for (int a = 0; a < N; a++) start[a + 1] = start[a] + degree[a];
    for (int a = 0; a < N; a++) fill[a] = start[a];
    for (int i = 0; i < n - 1; i++) to[fill[u[i]]++] = v[i], to[fill[v[i]]++] = u[i];
    int* queue = (int*)malloc(N * sizeof(int));
    int head = 0, tail = 0, left = n;
    for (int a = 1; a <= n; a++)
        if (degree[a] <= 1) queue[tail++] = a;
    while (left > 2) {
        int end = tail;
        left -= end - head;
        for (; head < end; head++) {
            int a = queue[head];
            for (int e = start[a]; e < start[a + 1]; e++)
                if (--degree[to[e]] == 1) queue[tail++] = to[e];
        }
    }
    int root = queue[head], extra[2] = {0, 0};
    if (tail - head == 2) {
        int a = queue[head], b = queue[head + 1];
        root = n + 1;
        for (int e = start[a]; e < start[a + 1]; e++)
            if (to[e] == b) to[e] = root;
        for (int e = start[b]; e < start[b + 1]; e++)
            if (to[e] == a) to[e] = root;
        extra[0] = a, extra[1] = b;
    }
    int* parent = (int*)calloc(N, sizeof(int));
    int* order = (int*)malloc(N * sizeof(int));
    int* depth = (int*)calloc(N, sizeof(int));
    int found = 1;
    order[0] = root;
    for (int i = 0; i < found; i++) {
        int a = order[i];
        if (a == n + 1) {
            for (int k = 0; k < 2; k++) parent[extra[k]] = a, order[found++] = extra[k];
            continue;
        }
        for (int e = start[a]; e < start[a + 1]; e++) {
            int b = to[e];
            if (b != parent[a]) parent[b] = a, order[found++] = b;
        }
    }
    /* height of every village, then name the shapes one height at a time */
    int* height = depth;
    for (int i = found - 1; i > 0; i--) {
        int a = order[i];
        if (height[a] + 1 > height[parent[a]]) height[parent[a]] = height[a] + 1;
    }
    int* level_start = (int*)calloc(N + 1, sizeof(int));
    int* level_fill = (int*)calloc(N + 1, sizeof(int));
    int* level = (int*)malloc(N * sizeof(int));
    for (int i = 0; i < found; i++) level_start[height[order[i]] + 1]++;
    for (int h = 0; h < N; h++) level_start[h + 1] += level_start[h];
    for (int h = 0; h < N; h++) level_fill[h] = level_start[h];
    for (int i = 0; i < found; i++) level[level_fill[height[order[i]]]++] = order[i];
    int* kstart = (int*)calloc(N + 1, sizeof(int));
    int* kfill = (int*)calloc(N + 1, sizeof(int));
    int* kids = (int*)malloc(N * sizeof(int));
    for (int i = 1; i < found; i++) kstart[parent[order[i]] + 1]++;
    for (int a = 0; a < N; a++) kstart[a + 1] += kstart[a];
    for (int a = 0; a < N; a++) kfill[a] = kstart[a];
    int* code = (int*)calloc(N, sizeof(int));
    int names = 0;
    key_start = kstart;
    key_kids = kids;
    for (int h = 0; h < N; h++) {
        int lo = level_start[h], hi = level_start[h + 1];
        if (lo == hi) break;
        for (int i = lo; i < hi; i++) {
            int a = level[i];
            qsort(kids + kstart[a], kstart[a + 1] - kstart[a], sizeof(int), by_int);
        }
        qsort(level + lo, hi - lo, sizeof(int), by_kids);
        for (int i = lo; i < hi; i++) {
            if (i == lo || by_kids(&level[i - 1], &level[i]) != 0) names++;
            code[level[i]] = names;
        }
        for (int i = lo; i < hi; i++) {
            int a = level[i];
            if (a != root) kids[kfill[parent[a]]++] = code[a];
        }
    }
    /* kinds from the top down: equal parent kind and equal code */
    int size = 1 << 18;
    long long* keys = (long long*)calloc(size, sizeof(long long));
    int* ids = (int*)calloc(size, sizeof(int));
    int* kind = (int*)calloc(N, sizeof(int));
    int* many = (int*)calloc(N + 1, sizeof(int));
    int made = 0;
    for (int i = 1; i < found; i++) {
        int a = order[i];
        long long key = (long long)kind[parent[a]] * 1000000 + code[a];
        int at = (int)(((unsigned long long)key * 0x9E3779B97F4A7C15ULL) >> 46);
        while (keys[at] && keys[at] != key) at = (at + 1) & (size - 1);
        if (!keys[at]) keys[at] = key, ids[at] = ++made;
        kind[a] = ids[at];
        if (a <= n) many[kind[a]]++;
    }
    if (root <= n) many[0] = 1;
    int total = 0, largest = 0;
    for (int k = 0; k <= made; k++)
        if (many[k]) {
            total++;
            if (many[k] > largest) largest = many[k];
        }
    *largest_kind = largest;
    free(start); free(fill); free(to); free(degree); free(queue); free(parent); free(order); free(depth);
    free(level_start); free(level_fill); free(level); free(kstart); free(kfill); free(kids); free(code);
    free(keys); free(ids); free(kind); free(many);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* u = (int*)malloc(n * sizeof(int));
    int* v = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &u[i], &v[i]);
    int largest;
    int total = kinds_of_villages(n, u, v, &largest);
    printf("%d %d\n", total, largest);
    free(u); free(v);
    return 0;
}
