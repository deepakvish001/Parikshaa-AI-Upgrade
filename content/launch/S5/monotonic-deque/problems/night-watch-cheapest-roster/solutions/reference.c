#include <stdio.h>
#include <stdlib.h>

/* Nights are 1..n. Night 0 and night n + 1 are pretend guards that cost nothing.
   best[i] = the cheapest roster for nights 1..i that has a guard on night i and no k nights in a row
   without a guard: best[i] = cost[i] + min(best[i - k .. i - 1]).
   The deque is an int array with head and tail: nights whose best rises from front to back. */
long long cheapest_roster(const long long *c, int n, int k) {
    long long *cost = (long long *)calloc(n + 2, sizeof(long long));
    long long *best = (long long *)calloc(n + 2, sizeof(long long));
    int *dq = (int *)malloc(sizeof(int) * (n + 2));
    for (int i = 1; i <= n; i++) cost[i] = c[i - 1];
    int head = 0, tail = 0;
    dq[tail++] = 0;
    for (int i = 1; i <= n + 1; i++) {
        if (dq[head] < i - k) head++;
        best[i] = cost[i] + best[dq[head]];
        while (tail > head && best[dq[tail - 1]] >= best[i]) tail--;
        dq[tail++] = i;
    }
    long long ans = best[n + 1];
    free(cost);
    free(best);
    free(dq);
    return ans;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long *c = (long long *)malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &c[i]);
    printf("%lld\n", cheapest_roster(c, n, k));
    free(c);
    return 0;
}
