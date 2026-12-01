#include <stdio.h>
#include <stdlib.h>

/* Sliding window in long long; best starts at the first window, a tie keeps the earlier start. */
int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long *a = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++)
        if (scanf("%lld", &a[i]) != 1) return 0;
    long long s = 0;
    for (int i = 0; i < k; i++) s += a[i];
    long long best = s;
    int start = 1;
    for (int i = k; i < n; i++) {
        s += a[i] - a[i - k];
        if (s > best) {
            best = s;
            start = i - k + 2;
        }
    }
    printf("%lld %d\n", best, start);
    free(a);
    return 0;
}
