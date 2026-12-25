#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long prefix(const long long* tree, int i) {
    long long total = 0;
    for (; i; i &= i - 1) total += tree[i];
    return total;
}

/* Message k is (type[k], a[k], b[k]). Write house and loss of each type 2 message; return how many. */
int transformer_spots(int n, const int* place, const int* load, int q, const int* type, const int* a,
                      const int* b, int* house, long long* loss) {
    long long* value = (long long*)calloc(n + 1, sizeof(long long));
    long long* tw = (long long*)calloc(n + 1, sizeof(long long));
    long long* tp = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) {
        value[i] = load[i - 1];
        for (int j = i; j <= n; j += j & -j) {
            tw[j] += value[i];
            tp[j] += value[i] * place[i - 1];
        }
    }
    int top = 1;
    while (top * 2 <= n) top *= 2;
    int m = 0;
    for (int k = 0; k < q; k++) {
        if (type[k] == 1) {
            long long dw = b[k] - value[a[k]], dp = dw * place[a[k] - 1];
            value[a[k]] = b[k];
            for (int j = a[k]; j <= n; j += j & -j) {
                tw[j] += dw;
                tp[j] += dp;
            }
            continue;
        }
        long long w0 = prefix(tw, a[k] - 1), p0 = prefix(tp, a[k] - 1);
        long long w1 = prefix(tw, b[k]), p1 = prefix(tp, b[k]);
        long long total = w1 - w0;
        if (total == 0) {
            house[m] = a[k];
            loss[m++] = 0;
            continue;
        }
        long long need = w0 + (total + 1) / 2;
        int at = 0;
        for (int step = top; step; step >>= 1) {
            if (at + step <= n && tw[at + step] < need) {
                at += step;
                need -= tw[at];
            }
        }
        int s = at + 1;
        long long wm = prefix(tw, s), pm = prefix(tp, s), x = place[s - 1];
        house[m] = s;
        loss[m++] = x * (wm - w0) - (pm - p0) + (p1 - pm) - x * (w1 - wm);
    }
    free(value);
    free(tw);
    free(tp);
    return m;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* place = (int*)malloc(n * sizeof(int));
    int* load = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &place[i]);
    for (int i = 0; i < n; i++) scanf("%d", &load[i]);
    int* type = (int*)malloc(q * sizeof(int));
    int* a = (int*)malloc(q * sizeof(int));
    int* b = (int*)malloc(q * sizeof(int));
    for (int k = 0; k < q; k++) scanf("%d %d %d", &type[k], &a[k], &b[k]);
    int* house = (int*)malloc(q * sizeof(int));
    long long* loss = (long long*)malloc(q * sizeof(long long));
    int m = transformer_spots(n, place, load, q, type, a, b, house, loss);
    for (int k = 0; k < m; k++) printf("%d %lld\n", house[k], loss[k]);
    return 0;
}
