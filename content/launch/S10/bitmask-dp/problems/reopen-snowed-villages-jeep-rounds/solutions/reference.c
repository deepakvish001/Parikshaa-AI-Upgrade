#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* road k joins villages u[k] and v[k] (1..n). Return the smallest total. */
long long cheapest_opening(int n, const long long* weight, int m, const int* u, const int* v) {
    int near[20] = {0};
    for (int k = 0; k < m; k++) {
        near[u[k] - 1] |= 1 << (v[k] - 1);
        near[v[k] - 1] |= 1 << (u[k] - 1);
    }
    long long* best = (long long*)calloc(1 << n, sizeof(long long));
    for (int mask = 1; mask < (1 << n); mask++) {
        long long low = -1;
        int rest = mask;
        while (rest) {
            int group = rest & -rest, todo = group;
            long long total = 0;
            while (todo) {
                int i = __builtin_ctz(todo);
                todo &= todo - 1;
                total += weight[i];
                int fresh = near[i] & mask & ~group;
                group |= fresh;
                todo |= fresh;
            }
            rest &= ~group;
            for (int members = group; members; members &= members - 1) {
                int bit = members & -members;
                long long cost = best[mask ^ bit] + total;
                if (low < 0 || cost < low) low = cost;
            }
        }
        best[mask] = low;
    }
    long long answer = best[(1 << n) - 1];
    free(best);
    return answer;
}

int main(void) {
    int n, m, u[140], v[140];
    long long weight[20];
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &weight[i]);
    for (int k = 0; k < m; k++) scanf("%d %d", &u[k], &v[k]);
    printf("%lld\n", cheapest_opening(n, weight, m, u, v));
    return 0;
}
