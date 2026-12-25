#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the number of pairs i < j whose lamps blink together by second L. */
long long count_pairs(int n, long long L, const int* a) {
    int top = 1;
    for (int i = 0; i < n; i++) if (a[i] > top) top = a[i];
    int* cnt = (int*)calloc(top + 1, sizeof(int));
    int* mu = (int*)calloc(top + 1, sizeof(int));
    int* from = (int*)calloc(top + 2, sizeof(int));
    int* put = (int*)calloc(top + 2, sizeof(int));
    long long* pre = (long long*)calloc(top + 1, sizeof(long long));
    for (int i = 0; i < n; i++) cnt[a[i]]++;
    mu[1] = 1;
    for (int i = 1; i <= top; i++)
        if (mu[i])
            for (int j = 2 * i; j <= top; j += i) mu[j] -= mu[i];
    for (int d = 1; d <= top; d++)
        if (mu[d])
            for (int m = d; m <= top; m += d) from[m + 1]++;
    for (int m = 1; m <= top + 1; m++) from[m] += from[m - 1];
    for (int m = 0; m <= top + 1; m++) put[m] = from[m];
    int* parts = (int*)malloc(sizeof(int) * (from[top + 1] + 1));
    for (int d = 1; d <= top; d++)
        if (mu[d])
            for (int m = d; m <= top; m += d) parts[put[m]++] = d;
    long long ordered = 0; /* pairs (i, j) in both orders, and i = j too */
    for (int D = 1; D <= top; D++) {
        long long K = top / D;
        for (int u = 1; u <= K; u++) pre[u] = pre[u - 1] + cnt[D * u];
        if (pre[K] == 0) continue;
        for (int at = from[D]; at < from[D + 1]; at++) {
            int d = parts[at];
            long long T = L * (D / d) / ((long long)D * D), found = 0;
            if (T >= K * K) {
                found = pre[K] * pre[K];
            } else {
                for (int u = 1; u <= K; u++)
                    if (cnt[D * u]) found += cnt[D * u] * pre[T / u < K ? T / u : K];
            }
            ordered += mu[d] * found;
        }
    }
    long long alone = 0;
    for (int i = 0; i < n; i++) alone += a[i] <= L;
    free(cnt);
    free(mu);
    free(from);
    free(put);
    free(pre);
    free(parts);
    return (ordered - alone) / 2;
}

int main(void) {
    int n;
    long long L;
    if (scanf("%d %lld", &n, &L) != 2) return 0;
    int* a = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", count_pairs(n, L, a));
    free(a);
    return 0;
}
