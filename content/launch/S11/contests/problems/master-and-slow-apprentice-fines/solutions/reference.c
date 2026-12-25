#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Order i takes the master t[i] minutes and the apprentice k*t[i]; fine w[i] a minute. */
typedef struct {
    int t, w;
} Order;

static int by_ratio(const void* a, const void* b) {
    const Order *x = a, *y = b;
    int left = x->t * y->w, right = y->t * x->w;
    return (left > right) - (left < right);
}
long long smallest_fine(int n, int k, const int* t, const int* w) {
    Order* order = malloc(n * sizeof(Order));
    int sum = 0;
    for (int i = 0; i < n; i++) {
        order[i].t = t[i];
        order[i].w = w[i];
        sum += t[i];
    }
    qsort(order, n, sizeof(Order), by_ratio);
    const long long big = 1000000000000000000LL;
    long long* dp = malloc((sum + 1) * sizeof(long long));
    long long* nxt = malloc((sum + 1) * sizeof(long long));
    dp[0] = 0;
    int total = 0;
    for (int j = 0; j < n; j++) {
        int need = order[j].t;
        long long fine = order[j].w;
        for (int x = 0; x <= total + need; x++) nxt[x] = big;
        for (int x = 0; x <= total; x++) {
            if (dp[x] >= big) continue;
            long long a = dp[x] + fine * (x + need);
            long long b = dp[x] + fine * k * (total - x + need);
            if (a < nxt[x + need]) nxt[x + need] = a;
            if (b < nxt[x]) nxt[x] = b;
        }
        long long* swap = dp;
        dp = nxt;
        nxt = swap;
        total += need;
    }
    long long best = big;
    for (int x = 0; x <= total; x++)
        if (dp[x] < best) best = dp[x];
    free(order);
    free(dp);
    free(nxt);
    return best;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* t = malloc(n * sizeof(int));
    int* w = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &t[i], &w[i]);
    printf("%lld\n", smallest_fine(n, k, t, w));
    free(t);
    free(w);
    return 0;
}
