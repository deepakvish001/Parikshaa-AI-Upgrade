#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* ops has 3 * q numbers t, a, b. Writes the answers into out and returns how many. */
int run_show(int n, int q, const int* ops, int* out) {
    int* pic = (int*)malloc(n * sizeof(int));
    int* at = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i < n; i++) { pic[i] = i + 1; at[i + 1] = i; }
    long long d = 1, off = 0;
    int m = 0;
    for (int k = 0; k < q; k++) {
        int t = ops[3 * k], a = ops[3 * k + 1], b = ops[3 * k + 2];
        if (t == 1) off = (off + a) % n;
        else if (t == 2) { d = -d; off = (n - 1 - off + n) % n; }
        else if (t == 3) {
            int i = (int)(((d * (a - 1 - off)) % n + n) % n);
            int j = (int)(((d * (b - 1 - off)) % n + n) % n);
            int keep = pic[i]; pic[i] = pic[j]; pic[j] = keep;
            at[pic[i]] = i; at[pic[j]] = j;
        } else if (t == 4) out[m++] = pic[(int)(((d * (a - 1 - off)) % n + n) % n)];
        else out[m++] = (int)(((d * at[a] + off) % n + n) % n) + 1;
    }
    free(pic);
    free(at);
    return m;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* ops = (int*)malloc(3 * q * sizeof(int));
    int* out = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < 3 * q; i++) scanf("%d", &ops[i]);
    int m = run_show(n, q, ops, out);
    for (int i = 0; i < m; i++) printf("%d\n", out[i]);
    free(ops);
    free(out);
    return 0;
}
