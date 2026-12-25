#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* nxt[u] is where tower u passes the ping (nxt[0] is unused). Write each answer to out. */
void meet_times(int n, const int* nxt, int q, const int* a, const int* b, const int* d, int* out) {
    int* up[30];
    for (int j = 0; j < 30; j++) {
        up[j] = (int*)malloc((n + 1) * sizeof(int));
        for (int v = 0; v <= n; v++) up[j][v] = j == 0 ? nxt[v] : up[j - 1][up[j - 1][v]];
    }
    for (int i = 0; i < q; i++) {
        int u = a[i], v = b[i];
        for (int j = 0; j < 30; j++)
            if (d[i] >> j & 1) u = up[j][u];
        if (u == v) {
            out[i] = d[i];
        } else if (up[16][u] != up[16][v]) {
            out[i] = -1;
        } else {
            int extra = 0;
            for (int j = 15; j >= 0; j--)
                if (up[j][u] != up[j][v]) {
                    u = up[j][u];
                    v = up[j][v];
                    extra += 1 << j;
                }
            out[i] = d[i] + extra + 1;
        }
    }
    for (int j = 0; j < 30; j++) free(up[j]);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* nxt = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
    int* a = (int*)malloc(q * sizeof(int));
    int* b = (int*)malloc(q * sizeof(int));
    int* d = (int*)malloc(q * sizeof(int));
    int* out = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d %d", &a[i], &b[i], &d[i]);
    meet_times(n, nxt, q, a, b, d, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    return 0;
}
