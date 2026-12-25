#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef unsigned long long u64;

static u64 stir(u64 z) {
    z += 0x9E3779B97F4A7C15ULL;
    z = (z ^ (z >> 30)) * 0xBF58476D1CE4E5B9ULL;
    z = (z ^ (z >> 27)) * 0x94D049BB133111EBULL;
    return z ^ (z >> 31);
}

static int by_value(const void* a, const void* b) {
    u64 x = *(const u64*)a, y = *(const u64*)b;
    return x < y ? -1 : x > y;
}

static int first_from(const u64* a, int n, u64 v) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] < v) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}
/* model[1..n], link i joins a[i] and b[i]. Write the number of twins of satellite x into answer[x - 1]. */
void twins(int n, const int* model, const int* a, const int* b, int* answer) {
    int* start = (int*)calloc(n + 3, sizeof(int));
    int* to = (int*)malloc(2 * n * sizeof(int));
    int* degree = (int*)calloc(n + 2, sizeof(int));
    for (int i = 0; i < n - 1; i++) {
        degree[a[i]]++;
        degree[b[i]]++;
    }
    for (int x = 1; x <= n; x++) start[x + 1] = start[x] + degree[x];
    int* fill = (int*)malloc((n + 2) * sizeof(int));
    memcpy(fill, start, (n + 2) * sizeof(int));
    for (int i = 0; i < n - 1; i++) {
        to[fill[a[i]]++] = b[i];
        to[fill[b[i]]++] = a[i];
    }
    int* queue = (int*)malloc((n + 2) * sizeof(int));
    int head = 0, tail = 0, left = n;
    for (int x = 1; x <= n; x++)
        if (degree[x] <= 1) queue[tail++] = x;
    while (left > 2) {
        int end = tail;
        left -= end - head;
        for (; head < end; head++) {
            int x = queue[head];
            for (int i = start[x]; i < start[x + 1]; i++)
                if (--degree[to[i]] == 1) queue[tail++] = to[i];
        }
    }
    int first = queue[head], second = tail - head == 2 ? queue[head + 1] : 0;
    int* parent = (int*)calloc(n + 2, sizeof(int));
    int* order = (int*)malloc((n + 2) * sizeof(int));
    int count = 0;
    order[count++] = first;
    if (second) {
        order[count++] = second;
        parent[first] = second;
        parent[second] = first;
    }
    for (int h = 0; h < count; h++) {
        int x = order[h];
        for (int i = start[x]; i < start[x + 1]; i++)
            if (to[i] != parent[x]) {
                parent[to[i]] = x;
                order[count++] = to[i];
            }
    }
    u64* sum = (u64*)calloc(n + 2, sizeof(u64));
    u64* shape = (u64*)calloc(n + 2, sizeof(u64));
    u64* group = (u64*)calloc(n + 2, sizeof(u64));
    for (int i = count - 1; i >= 0; i--) {
        int x = order[i];
        shape[x] = stir(sum[x] + stir(stir((u64)model[x])));
        if (i >= (second ? 2 : 1)) sum[parent[x]] += stir(shape[x]);
    }
    for (int i = 0; i < count; i++) {
        int x = order[i];
        u64 above = i < (second ? 2 : 1) ? (second ? stir(shape[first] + shape[second]) : 7) : group[parent[x]];
        group[x] = stir(stir(above) + shape[x]);
    }
    u64* sorted = (u64*)malloc(n * sizeof(u64));
    for (int x = 1; x <= n; x++) sorted[x - 1] = group[x];
    qsort(sorted, n, sizeof(u64), by_value);
    for (int x = 1; x <= n; x++)
        answer[x - 1] = first_from(sorted, n, group[x] + 1) - first_from(sorted, n, group[x]);
    free(start); free(to); free(degree); free(fill); free(queue);
    free(parent); free(order); free(sum); free(shape); free(group); free(sorted);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* model = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &model[i]);
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &a[i], &b[i]);
    int* answer = (int*)malloc(n * sizeof(int));
    twins(n, model, a, b, answer);
    for (int i = 0; i < n; i++) printf("%d%c", answer[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
