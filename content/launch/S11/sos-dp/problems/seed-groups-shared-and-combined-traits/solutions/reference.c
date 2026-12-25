#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007

/* order i is (x[i], y[i]); writes the q counts into out */
void exact_groups(int m, const int* a, int n, const int* x, const int* y, int q, int* out) {
    int* code = (int*)calloc(1 << m, sizeof(int));
    int total = 1;
    for (int j = 0; j < m; j++) {
        for (int s = 0; s < (1 << j); s++) code[s | (1 << j)] = code[s] + total;
        total *= 3;
    }
    int* cnt = (int*)calloc(total, sizeof(int));
    for (int i = 0; i < n; i++) cnt[code[a[i]]]++;
    for (int step = 1; step < total; step *= 3)
        for (int start = 0; start < total; start += 3 * step)
            for (int i = start; i < start + step; i++) cnt[i + 2 * step] = cnt[i] + cnt[i + step];
    int* power = (int*)malloc((n + 1) * sizeof(int));
    power[0] = 1;
    for (int i = 1; i <= n; i++) power[i] = power[i - 1] * 2 % MOD;
    int* groups = (int*)malloc(total * sizeof(int));
    for (int i = 0; i < total; i++) groups[i] = (power[cnt[i]] - 1 + MOD) % MOD;
    for (int step = 1; step < total; step *= 3)
        for (int start = 0; start < total; start += 3 * step)
            for (int i = start; i < start + step; i++) {
                long long rest = (long long)groups[i + 2 * step] - groups[i] - groups[i + step];
                groups[i + 2 * step] = (int)((rest % MOD + MOD) % MOD);
            }
    for (int i = 0; i < q; i++) out[i] = (x[i] & ~y[i]) ? 0 : groups[code[x[i]] + 2 * code[y[i] ^ x[i]]];
    free(code);
    free(cnt);
    free(power);
    free(groups);
}

int main(void) {
    int n, q, m;
    if (scanf("%d %d %d", &n, &q, &m) != 3) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* x = (int*)malloc(q * sizeof(int));
    int* y = (int*)malloc(q * sizeof(int));
    int* out = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &x[i], &y[i]);
    exact_groups(m, a, n, x, y, q, out);
    for (int i = 0; i < q; i++) printf("%d ", out[i]);
    printf("\n");
    free(a);
    free(x);
    free(y);
    free(out);
    return 0;
}
