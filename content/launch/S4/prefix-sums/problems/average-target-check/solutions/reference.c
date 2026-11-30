#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    /* pre[i] = a[1] + ... + a[i]; pre[0] = 0 stands for "no days". */
    long long *pre = malloc(sizeof(long long) * (size_t)(n + 1));
    pre[0] = 0;
    for (int i = 1; i <= n; i++) {
        long long x;
        scanf("%lld", &x);
        pre[i] = pre[i - 1] + x;
    }
    char *out = malloc((size_t)q * 4 + 1);
    size_t len = 0;
    while (q--) {
        int l, r;
        long long k;
        scanf("%d %d %lld", &l, &r, &k);
        long long total = pre[r] - pre[l - 1];
        long long need = k * (long long)(r - l + 1);
        const char *ans = total >= need ? "YES\n" : "NO\n";
        while (*ans) out[len++] = *ans++;
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(pre);
    return 0;
}
