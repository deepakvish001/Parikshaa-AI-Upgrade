#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* queries holds l and r of each query one after the other; write one count per query into answer. */
void winning_moves(int n, const int* x, int q, const int* queries, int* answer) {
    static int spf[1000001];
    static int xors[40001];
    static int have[40001][5];
    for (int p = 2; p <= 1000000; p++)
        if (!spf[p])
            for (int m = p; m <= 1000000; m += p)
                if (!spf[m]) spf[m] = p;
    for (int i = 0; i < n; i++) {
        int v = x[i], total = 0;
        for (int b = 0; b < 5; b++) have[i + 1][b] = have[i][b];
        while (v > 1) {
            int p = spf[v], e = 0;
            while (v % p == 0) v /= p, e++;
            total ^= e;
            for (int b = 0; b < 5; b++) have[i + 1][b] += e >> b & 1;
        }
        xors[i + 1] = xors[i] ^ total;
    }
    for (int k = 0; k < q; k++) {
        int l = queries[2 * k], r = queries[2 * k + 1];
        int nim = xors[r] ^ xors[l - 1];
        int b = nim == 0 ? 0 : 31 - __builtin_clz(nim);
        answer[k] = nim == 0 ? 0 : have[r][b] - have[l - 1][b];
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* x = (int*)malloc(n * sizeof(int));
    int* queries = (int*)malloc(2 * q * sizeof(int));
    int* answer = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &x[i]);
    for (int k = 0; k < 2 * q; k++) scanf("%d", &queries[k]);
    winning_moves(n, x, q, queries, answer);
    for (int k = 0; k < q; k++) printf("%d\n", answer[k]);
    free(x);
    free(queries);
    free(answer);
    return 0;
}
