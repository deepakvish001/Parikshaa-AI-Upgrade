#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_ratio(const void* a, const void* b) {
    const int* p = (const int*)a;
    const int* q = (const int*)b;
    return p[0] * q[1] - q[0] * p[1];
}
/* Return the smallest total loss with at most one boat on the side crane. */
long long least_loss(long long d, const int* t, const int* w, int n) {
    int (*boats)[2] = malloc(n * sizeof(*boats));
    long long later = 0;
    for (int i = 0; i < n; i++) {
        boats[i][0] = t[i];
        boats[i][1] = w[i];
        later += w[i];
    }
    qsort(boats, n, sizeof(*boats), by_ratio);
    long long clock_now = 0, total = 0, best = 0;
    for (int i = 0; i < n; i++) {
        long long need = boats[i][0], rate = boats[i][1];
        clock_now += need;
        later -= rate;
        total += rate * clock_now;
        long long gain = rate * clock_now + need * later - rate * (need + d);
        if (gain > best) best = gain;
    }
    free(boats);
    return total - best;
}

int main(void) {
    int n;
    long long d;
    if (scanf("%d %lld", &n, &d) != 2) return 0;
    int* t = (int*)malloc(n * sizeof(int));
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &t[i], &w[i]);
    printf("%lld\n", least_loss(d, t, w, n));
    free(t);
    free(w);
    return 0;
}
