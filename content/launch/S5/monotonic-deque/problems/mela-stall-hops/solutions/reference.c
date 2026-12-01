#include <stdio.h>
#include <stdlib.h>
#include <limits.h>

/* best[i] = a[i] + max(0, max over j in i-k .. i-1 of best[j] - c*(i - j)). Since
   best[j] - c*(i - j) = (best[j] + c*j) - c*i, the best j has the largest key best[j] + c*j:
   a sliding window maximum, kept in an int[] deque of indices with falling keys. */
long long best_walk(const int *a, int n, int k, long long c) {
    long long *best = malloc(sizeof(long long) * n); /* totals reach 10^10: 64 bits */
    int *dq = malloc(sizeof(int) * n);
    int head = 0, tail = 0;
    long long ans = LLONG_MIN;
    for (int i = 0; i < n; i++) {
        while (tail > head && dq[head] < i - k) head++; /* more than k stalls back */
        long long carry = 0;
        if (tail > head) {
            long long from = best[dq[head]] + c * dq[head] - c * i;
            if (from > 0) carry = from;
        }
        best[i] = a[i] + carry;
        if (best[i] > ans) ans = best[i];
        long long key = best[i] + c * i;
        while (tail > head && best[dq[tail - 1]] + c * dq[tail - 1] <= key) tail--; /* never better again */
        dq[tail++] = i;
    }
    free(best);
    free(dq);
    return ans;
}

int main(void) {
    int n, k;
    long long c;
    if (scanf("%d %d %lld", &n, &k, &c) != 3) return 0;
    int *a = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", best_walk(a, n, k, c));
    free(a);
    return 0;
}
