#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
static long long tree_total[1 << 18], tree_lazy[1 << 18];
static void apply_factor(int node, long long factor) {
    tree_total[node] = tree_total[node] * factor % MOD;
    tree_lazy[node] = tree_lazy[node] * factor % MOD;
}
static int by_value(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}
/* s is 0-based. Returns the sum of points modulo 1000000007. */
int total_points(int n, const int* s) {
    int* speeds = (int*)malloc(n * sizeof(int));
    memcpy(speeds, s, n * sizeof(int));
    qsort(speeds, n, sizeof(int), by_value);
    int distinct = 0;
    for (int i = 0; i < n; i++)
        if (distinct == 0 || speeds[i] != speeds[distinct - 1]) speeds[distinct++] = speeds[i];
    int size = 1, depth = 0;
    while (size < distinct) {
        size *= 2;
        depth++;
    }
    for (int i = 0; i < 2 * size; i++) {
        tree_total[i] = 0;
        tree_lazy[i] = 1;
    }
    for (int i = 0; i < n; i++) {
        int low = 0, high = distinct - 1;
        while (low < high) {
            int mid = (low + high) / 2;
            if (speeds[mid] < s[i]) low = mid + 1;
            else high = mid;
        }
        int leaf = size + low;
        long long below = 0;
        for (int level = depth - 1; level >= 0; level--) {
            int node = leaf >> (level + 1);
            if (tree_lazy[node] != 1) {
                apply_factor(2 * node, tree_lazy[node]);
                apply_factor(2 * node + 1, tree_lazy[node]);
                tree_lazy[node] = 1;
            }
            if (leaf >> level & 1) below += tree_total[2 * node];
            else apply_factor(2 * node + 1, 2);
        }
        tree_total[leaf] = (2 * tree_total[leaf] + s[i] * ((1 + below) % MOD)) % MOD;
        for (int node = leaf >> 1; node; node >>= 1)
            tree_total[node] = (tree_total[2 * node] + tree_total[2 * node + 1]) % MOD;
    }
    free(speeds);
    return (int)tree_total[1];
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* s = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &s[i]);
    printf("%d\n", total_points(n, s));
    free(s);
    return 0;
}
