#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* w[i] grams of kind i (1-based). Fill p, x, q with the n boxes. */
void pack_boxes(int n, long long W, long long* w, int* p, long long* x, int* q) {
    int* small = (int*)malloc((n + 1) * sizeof(int));
    int* big = (int*)malloc((n + 1) * sizeof(int));
    int ns = 0, nb = 0;
    for (int i = 1; i <= n; i++) {
        if (w[i] <= W) small[ns++] = i;
        else big[nb++] = i;
    }
    for (int b = 0; b < n; b++) {
        if (ns > 0) {
            p[b] = small[--ns];
            x[b] = w[p[b]];
            q[b] = p[b];
            if (x[b] < W) {
                q[b] = big[nb - 1];
                w[q[b]] -= W - x[b];
            }
        } else {
            p[b] = q[b] = big[nb - 1];
            x[b] = W;
            w[p[b]] -= W;
        }
        if (nb > 0 && w[big[nb - 1]] <= W) {
            int last = big[--nb];
            if (w[last] > 0) small[ns++] = last;
        }
    }
    free(small);
    free(big);
}

int main(void) {
    static long long w[40005], x[40005];
    static int p[40005], q[40005];
    int n;
    long long W;
    if (scanf("%d %lld", &n, &W) != 2) return 0;
    for (int i = 1; i <= n; i++) scanf("%lld", &w[i]);
    pack_boxes(n, W, w, p, x, q);
    for (int b = 0; b < n; b++) printf("%d %lld %d\n", p[b], x[b], q[b]);
    return 0;
}
