#include <stdio.h>
#include <stdlib.h>
#include <limits.h>

/* pre[i] = p[0] + ... + p[i - 1]. The stretch of days j + 1 .. e (1-based) earns pre[e] - pre[j],
   and its length e - j must be between L and R, so j runs over e - R .. e - L.
   For each end e, take the smallest pre[j] in that window. The deque is an int array with head and
   tail, holding j with rising pre[j]. */
long long best_stretch(const long long *p, int n, int L, int R) {
    long long *pre = (long long *)malloc(sizeof(long long) * (n + 1));
    int *dq = (int *)malloc(sizeof(int) * (n + 1));
    pre[0] = 0;
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + p[i];
    int head = 0, tail = 0;
    long long best = LLONG_MIN;
    for (int e = L; e <= n; e++) {
        int j = e - L;
        while (tail > head && pre[dq[tail - 1]] >= pre[j]) tail--;
        dq[tail++] = j;
        if (dq[head] < e - R) head++;
        long long cand = pre[e] - pre[dq[head]];
        if (cand > best) best = cand;
    }
    free(pre);
    free(dq);
    return best;
}

int main(void) {
    int n, L, R;
    if (scanf("%d %d %d", &n, &L, &R) != 3) return 0;
    long long *p = (long long *)malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &p[i]);
    printf("%lld\n", best_stretch(p, n, L, R));
    free(p);
    return 0;
}
