#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long *v = malloc(sizeof(long long) * (size_t)n);
    long long *w = malloc(sizeof(long long) * (size_t)(n - k + 1));
    for (int i = 0; i < n; i++) scanf("%lld", &v[i]);
    /* w[s] = v[s] + ... + v[s + k - 1], built by sliding: 1 day in, 1 day out */
    long long cur = 0;
    for (int i = 0; i < n; i++) {
        cur += v[i];
        if (i >= k) cur -= v[i - k];
        if (i >= k - 1) w[i - k + 1] = cur;
    }
    long long left_best = 0, ans = 0;
    for (int s = k; s <= n - k; s++) {
        if (w[s - k] > left_best) left_best = w[s - k];
        if (left_best + w[s] > ans) ans = left_best + w[s];
    }
    printf("%lld\n", ans);
    free(v);
    free(w);
    return 0;
}
