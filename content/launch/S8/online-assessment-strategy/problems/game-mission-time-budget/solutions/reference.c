#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the largest total points within T minutes. */
long long best_score(int n, int T, const int* a, const int* p, const int* b, const int* q) {
    long long* best = (long long*)calloc(T + 1, sizeof(long long));
    for (int i = 0; i < n; i++) {
        for (int t = T; t >= a[i]; t--) {
            if (best[t - a[i]] + p[i] > best[t]) best[t] = best[t - a[i]] + p[i];
            if (t >= b[i] && best[t - b[i]] + q[i] > best[t]) best[t] = best[t - b[i]] + q[i];
        }
    }
    long long score = best[T];
    free(best);
    return score;
}

int main(void) {
    int n, T;
    static int a[205], p[205], b[205], q[205];
    if (scanf("%d %d", &n, &T) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d %d %d", &a[i], &p[i], &b[i], &q[i]);
    printf("%lld\n", best_score(n, T, a, p, b, q));
    return 0;
}
