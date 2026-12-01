#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    /* p[j] = a[0] + ... + a[j - 1]; the block of days i + 1 .. j totals p[j] - p[i] */
    long long *p = malloc(sizeof(long long) * (size_t)(n + 1));
    int *dq = malloc(sizeof(int) * (size_t)(n + 1));   /* starts, p[i] strictly increasing */
    p[0] = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        scanf("%lld", &x);
        p[i + 1] = p[i] + x;
    }
    int head = 0, tail = 0, best = n + 1;   /* the deque is dq[head .. tail - 1] */
    for (int j = 0; j <= n; j++) {
        while (head < tail && p[j] - p[dq[head]] >= k) {
            if (j - dq[head] < best) best = j - dq[head];
            head++;
        }
        while (head < tail && p[dq[tail - 1]] >= p[j]) tail--;
        dq[tail++] = j;
    }
    printf("%d\n", best <= n ? best : -1);
    free(p);
    free(dq);
    return 0;
}
