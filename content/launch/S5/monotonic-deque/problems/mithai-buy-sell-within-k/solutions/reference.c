#include <stdio.h>
#include <stdlib.h>
#include <limits.h>

/* Buy on day i, sell on day j, with 1 <= j - i <= k. For each j, the cheapest buy day in
   j - k .. j - 1 is a sliding window minimum: a deque of indices whose prices rise front to back. */
int best_trade(const int *p, int n, int k, int *dq) {
    int head = 0, tail = 0; /* int[] deque: dq[head .. tail - 1] */
    int best = INT_MIN;
    for (int j = 1; j < n; j++) {
        int i = j - 1; /* day j - 1 becomes a possible buy day for j */
        while (tail > head && p[dq[tail - 1]] >= p[i]) tail--; /* not cheaper and older: useless */
        dq[tail++] = i;
        while (dq[head] < j - k) head++; /* too old: the khoya would spoil */
        int profit = p[j] - p[dq[head]];
        if (profit > best) best = profit;
    }
    return best;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    int *p = malloc(sizeof(int) * 100005);
    int *dq = malloc(sizeof(int) * 100005);
    while (t--) {
        int n, k;
        scanf("%d %d", &n, &k);
        for (int x = 0; x < n; x++) scanf("%d", &p[x]);
        printf("%d\n", best_trade(p, n, k, dq));
    }
    free(p);
    free(dq);
    return 0;
}
