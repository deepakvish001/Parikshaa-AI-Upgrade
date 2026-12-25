#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* have[i] is the set of scenes of actor i as bits; write its total to result[i]. */
void actor_days(int n, int r, int rules[][2], int q, const int* have, long long* result) {
    int size = 1 << n, need[17] = {0};
    for (int i = 0; i < r; i++) need[rules[i][1] - 1] |= 1 << (rules[i][0] - 1);
    long long* reach = (long long*)calloc(size, sizeof(long long));
    long long* finish = (long long*)calloc(size, sizeof(long long));
    long long* inside = (long long*)calloc(size, sizeof(long long));
    long long* around = (long long*)calloc(size, sizeof(long long));
    reach[0] = 1;
    for (int mask = 0; mask < size; mask++) {
        if (!reach[mask]) continue;
        for (int v = 0; v < n; v++)
            if (!(mask >> v & 1) && (mask & need[v]) == need[v]) reach[mask | 1 << v] += reach[mask];
    }
    finish[size - 1] = 1;
    for (int mask = size - 1; mask >= 0; mask--) {
        if (!reach[mask]) continue;
        for (int v = 0; v < n; v++)
            if (!(mask >> v & 1) && (mask & need[v]) == need[v]) finish[mask] += finish[mask | 1 << v];
        inside[mask] = around[mask] = reach[mask] * finish[mask];
    }
    for (int v = 0; v < n; v++)
        for (int mask = 0; mask < size; mask++)
            if (mask >> v & 1) {
                inside[mask] += inside[mask ^ 1 << v];
                around[mask ^ 1 << v] += around[mask];
            }
    long long base = reach[size - 1] * (n + 2);
    for (int i = 0; i < q; i++) result[i] = base - inside[size - 1 - have[i]] - around[have[i]];
    free(reach);
    free(finish);
    free(inside);
    free(around);
}

int main(void) {
    int n, r, q;
    static int rules[136][2], have[10000];
    static long long result[10000];
    if (scanf("%d %d %d", &n, &r, &q) != 3) return 0;
    for (int i = 0; i < r; i++) scanf("%d %d", &rules[i][0], &rules[i][1]);
    for (int i = 0; i < q; i++) {
        int k, s;
        scanf("%d", &k);
        while (k--) {
            scanf("%d", &s);
            have[i] |= 1 << (s - 1);
        }
    }
    actor_days(n, r, rules, q, have, result);
    for (int i = 0; i < q; i++) printf("%lld\n", result[i]);
    return 0;
}
