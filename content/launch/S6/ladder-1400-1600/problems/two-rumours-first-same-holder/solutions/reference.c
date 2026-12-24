#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* nxt[i] is who member i forwards to. Question j is (qa[j], qb[j]); write its answer in out[j]. */
void meet_minutes(int n, const int* nxt, int q, const int* qa, const int* qb, int* out) {
    int* up[17];
    for (int k = 0; k < 17; k++) {
        up[k] = (int*)calloc(n + 1, sizeof(int));
        for (int i = 1; i <= n; i++) up[k][i] = k == 0 ? nxt[i] : up[k - 1][up[k - 1][i]];
    }
    for (int j = 0; j < q; j++) {
        int a = qa[j], b = qb[j], t = 0;
        if (a != b) {
            for (int k = 16; k >= 0; k--)
                if (up[k][a] != up[k][b]) {
                    a = up[k][a];
                    b = up[k][b];
                    t += 1 << k;
                }
            t = nxt[a] == nxt[b] ? t + 1 : -1;
        }
        out[j] = t;
    }
    for (int k = 0; k < 17; k++) free(up[k]);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* nxt = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
    int* qa = (int*)malloc(sizeof(int) * q);
    int* qb = (int*)malloc(sizeof(int) * q);
    int* out = (int*)malloc(sizeof(int) * q);
    for (int j = 0; j < q; j++) scanf("%d %d", &qa[j], &qb[j]);
    meet_minutes(n, nxt, q, qa, qb, out);
    for (int j = 0; j < q; j++) printf("%d\n", out[j]);
    free(nxt);
    free(qa);
    free(qb);
    free(out);
    return 0;
}
