#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}

void best_give_up(long long limit, int n, const int* need, long long best[3]) {
    long long* order = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) order[i] = need[i] * 1000000LL + i;
    qsort(order, n, sizeof(long long), by_value);
    long long* cnt = (long long*)calloc(n + 1, sizeof(long long));
    long long* tot = (long long*)calloc(n + 1, sizeof(long long));
    int top = 1;
    while (top * 2 <= n) top *= 2;
    best[0] = best[1] = best[2] = 0;
    int at = 0;
    while (at < n) {
        long long c = order[at] / 1000000;
        for (; at < n && order[at] / 1000000 == c; at++)
            for (int i = (int)(order[at] % 1000000) + 1; i <= n; i += i & -i) {
                cnt[i]++;
                tot[i] += c;
            }
        long long caught = 0, used = 0;
        int pos = 0;
        for (int step = top; step; step /= 2) {
            int q = pos + step;
            if (q <= n && used + tot[q] + c * (q - caught - cnt[q]) <= limit) {
                pos = q;
                caught += cnt[q];
                used += tot[q];
            }
        }
        if (caught && caught >= best[0]) {
            long long before = 0, spent = 0;
            int i = 0;
            for (int step = top; step; step /= 2) {
                int q = i + step;
                if (q <= n && before + cnt[q] < caught) {
                    i = q;
                    before += cnt[q];
                    spent += tot[q];
                }
            }
            long long last = spent + need[i] + c * (i - before);
            if (caught > best[0] || last < best[1]) {
                best[0] = caught;
                best[1] = last;
                best[2] = c;
            }
        }
    }
    free(order);
    free(cnt);
    free(tot);
}

int main(void) {
    int n;
    long long limit, best[3];
    if (scanf("%d %lld", &n, &limit) != 2) return 0;
    int* need = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &need[i]);
    best_give_up(limit, n, need, best);
    printf("%lld %lld %lld\n", best[0], best[1], best[2]);
    return 0;
}
