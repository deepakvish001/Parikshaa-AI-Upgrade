#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Track i joins a[i] and b[i]. Writes plan k into plan[] and returns its length, or 0. */
int kth_plan(int n, int m, const int* a, const int* b, long long k, int* plan) {
    int near[19] = {0};
    for (int i = 0; i < m; i++) {
        near[a[i] - 1] |= 1 << (b[i] - 1);
        near[b[i] - 1] |= 1 << (a[i] - 1);
    }
    int size = 1 << n;
    int* reach = (int*)calloc(size, sizeof(int));
    long long* ways = (long long*)calloc(size, sizeof(long long));
    for (int mask = 1; mask < size; mask++) reach[mask] = reach[mask & (mask - 1)] | near[__builtin_ctz(mask)];
    ways[size - 1] = 1;
    for (int mask = size - 3; mask > 0; mask -= 2) {
        long long total = 0;
        for (int rest = reach[mask] & ~mask; rest; rest &= rest - 1) total += ways[mask | (rest & -rest)];
        ways[mask] = total;
    }
    int length = 0;
    if (k <= ways[1]) {
        for (int mask = 1; mask != size - 1;) {
            int rest = reach[mask] & ~mask;
            while (k > ways[mask | (rest & -rest)]) {
                k -= ways[mask | (rest & -rest)];
                rest &= rest - 1;
            }
            mask |= rest & -rest;
            plan[length++] = __builtin_ctz(rest) + 1;
        }
    }
    free(reach);
    free(ways);
    return length;
}

int main(void) {
    int n, m, a[171], b[171], plan[19];
    long long k;
    if (scanf("%d %d %lld", &n, &m, &k) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    int length = kth_plan(n, m, a, b, k, plan);
    if (length == 0) printf("-1");
    for (int i = 0; i < length; i++) printf(i ? " %d" : "%d", plan[i]);
    printf("\n");
    return 0;
}
