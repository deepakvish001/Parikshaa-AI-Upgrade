#include <stdio.h>
#include <stdlib.h>

/* Days l+1..r have total P[r] - P[l]. For each end r we want the largest l < r with
   P[l] <= P[r] - k. int[] deque of prefix indices whose P values rise front to back.
   Writes the length and first day of the shortest streak (earliest on ties), or -1 and -1. */
void shortest_streak(const int *a, int n, long long k, long long *pre, int *dq, int *best_len, int *best_start) {
    pre[0] = 0; /* sums reach 10^10: 64 bits */
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + a[i];
    int head = 0, tail = 0;
    dq[tail++] = 0;
    *best_len = -1;
    *best_start = -1;
    for (int r = 1; r <= n; r++) {
        while (tail > head && pre[r] - pre[dq[head]] >= k) {
            int l = dq[head++]; /* l is done: a later end would only make a longer streak */
            if (*best_len == -1 || r - l < *best_len) {
                *best_len = r - l;
                *best_start = l + 1;
            }
        }
        while (tail > head && pre[dq[tail - 1]] >= pre[r]) tail--; /* lower and closer start wins */
        dq[tail++] = r;
    }
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    int *a = malloc(sizeof(int) * 100005);
    int *dq = malloc(sizeof(int) * 100005);
    long long *pre = malloc(sizeof(long long) * 100005);
    while (t--) {
        int n;
        long long k;
        scanf("%d %lld", &n, &k);
        for (int i = 0; i < n; i++) scanf("%d", &a[i]);
        int len, start;
        shortest_streak(a, n, k, pre, dq, &len, &start);
        if (len == -1) printf("-1\n");
        else printf("%d %d\n", len, start);
    }
    free(a);
    free(dq);
    free(pre);
    return 0;
}
