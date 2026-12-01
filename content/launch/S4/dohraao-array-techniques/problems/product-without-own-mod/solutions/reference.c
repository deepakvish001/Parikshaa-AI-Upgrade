#include <stdio.h>
#include <stdlib.h>

#define MOD 1000000007LL

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    long long *pre = malloc(sizeof(long long) * (size_t)(n + 1));
    long long *ans = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    /* pre[i] = a[0] * ... * a[i - 1] mod MOD */
    pre[0] = 1;
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] * a[i] % MOD;
    long long suf = 1;
    for (int i = n - 1; i >= 0; i--) {
        ans[i] = pre[i] * suf % MOD;
        suf = suf * a[i] % MOD;
    }
    char *out = malloc((size_t)n * 12 + 2);
    size_t len = 0;
    for (int i = 0; i < n; i++) {
        len += (size_t)sprintf(out + len, i ? " %lld" : "%lld", ans[i]);
    }
    out[len++] = '\n';
    fwrite(out, 1, len, stdout);
    free(a); free(pre); free(ans); free(out);
    return 0;
}
