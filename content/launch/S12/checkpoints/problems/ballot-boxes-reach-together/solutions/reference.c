#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* parent[i], t[i], c[i] describe the road of place i, for i = 2..n. Returns the least total, or -1. */
long long extra_minutes(int n, const int* parent, const long long* t, const long long* c) {
    long long* low = (long long*)calloc(n + 1, sizeof(long long));
    long long* high = (long long*)calloc(n + 1, sizeof(long long));
    long long* at = (long long*)calloc(n + 1, sizeof(long long));
    char* has_child = (char*)calloc(n + 1, 1);
    long long total = 0;
    for (int i = 1; i <= n; i++) high[i] = 1000000000000000000LL;
    for (int i = n; i >= 1; i--) {
        if (!has_child[i]) high[i] = 0;
        if (low[i] > high[i]) {
            total = -1;
            break;
        }
        if (i > 1) {
            int p = parent[i];
            has_child[p] = 1;
            if (low[i] + t[i] > low[p]) low[p] = low[i] + t[i];
            if (high[i] + t[i] + c[i] < high[p]) high[p] = high[i] + t[i] + c[i];
        }
    }
    if (total == 0) {
        at[1] = low[1];
        for (int i = 2; i <= n; i++) {
            int p = parent[i];
            at[i] = at[p] - t[i] - c[i];
            if (low[i] > at[i]) at[i] = low[i];
            total += at[p] - at[i] - t[i];
        }
    }
    free(low);
    free(high);
    free(at);
    free(has_child);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    long long* t = (long long*)calloc(n + 1, sizeof(long long));
    long long* c = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 2; i <= n; i++) scanf("%d %lld %lld", &parent[i], &t[i], &c[i]);
    printf("%lld\n", extra_minutes(n, parent, t, c));
    free(parent);
    free(t);
    free(c);
    return 0;
}
