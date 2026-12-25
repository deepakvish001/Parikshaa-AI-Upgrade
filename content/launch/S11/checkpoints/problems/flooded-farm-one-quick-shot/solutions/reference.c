#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const int* need_of;
static const int* loss_of;
static int by_ratio(const void* x, const void* y) {
    int a = *(const int*)x, b = *(const int*)y;
    long long p = (long long)need_of[a] * loss_of[b], q = (long long)need_of[b] * loss_of[a];
    return (p > q) - (p < q);
}
/* Returns the largest total of health points. */
long long most_saved(int T, int n, const int* t, const int* v, const int* d) {
    int* order = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) order[i] = i;
    need_of = t;
    loss_of = d;
    qsort(order, n, sizeof(int), by_ratio);
    const long long low = -1000000000000000000LL;
    long long* plain = (long long*)malloc((T + 1) * sizeof(long long));
    long long* shot = (long long*)malloc((T + 1) * sizeof(long long));
    for (int x = 0; x <= T; x++) plain[x] = shot[x] = low;
    plain[0] = 0;
    for (int k = 0; k < n; k++) {
        int i = order[k];
        for (int x = T; x >= 0; x--) {
            if (plain[x] + v[i] > shot[x]) shot[x] = plain[x] + v[i];
            if (x >= t[i]) {
                long long gain = v[i] - (long long)d[i] * x;
                if (shot[x - t[i]] + gain > shot[x]) shot[x] = shot[x - t[i]] + gain;
                if (plain[x - t[i]] + gain > plain[x]) plain[x] = plain[x - t[i]] + gain;
            }
        }
    }
    long long best = 0;
    for (int x = 0; x <= T; x++) {
        if (plain[x] > best) best = plain[x];
        if (shot[x] > best) best = shot[x];
    }
    free(order);
    free(plain);
    free(shot);
    return best;
}

int main(void) {
    int n, T;
    if (scanf("%d %d", &n, &T) != 2) return 0;
    int* t = (int*)malloc(n * sizeof(int));
    int* v = (int*)malloc(n * sizeof(int));
    int* d = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &t[i], &v[i], &d[i]);
    printf("%lld\n", most_saved(T, n, t, v, d));
    return 0;
}
