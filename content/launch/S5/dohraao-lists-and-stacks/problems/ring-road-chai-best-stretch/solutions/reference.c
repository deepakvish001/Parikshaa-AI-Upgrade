#include <stdio.h>
#include <stdlib.h>
#include <limits.h>

/* Best total of 1..k stops in a row around the ring. Prefix sums need 64 bits. */
long long best_stretch(const int *a, int n, int k) {
    int m = n + k - 1;
    long long *pre = malloc(sizeof(long long) * (m + 1));
    int *window = malloc(sizeof(int) * (m + 1));
    pre[0] = 0;
    for (int i = 0; i < m; i++) pre[i + 1] = pre[i] + a[i % n];
    int head = 0, tail = 0;
    long long best = LLONG_MIN;
    for (int j = 1; j <= m; j++) {
        while (tail > head && pre[window[tail - 1]] >= pre[j - 1]) tail--;
        window[tail++] = j - 1;
        while (window[head] < j - k) head++;
        long long gain = pre[j] - pre[window[head]];
        if (gain > best) best = gain;
    }
    free(pre);
    free(window);
    return best;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int *a = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", best_stretch(a, n, k));
    free(a);
    return 0;
}
