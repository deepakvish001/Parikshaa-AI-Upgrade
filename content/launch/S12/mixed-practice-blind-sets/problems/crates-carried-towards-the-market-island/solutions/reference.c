#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int good(const int* crates, int target, int child, int up) {
    int need = (crates[up] ^ target) - crates[up];
    return need > 0 && need <= crates[child] ? 1 : 0;
}

/* parent[i] is p_i for i = 2..n; crates[i] is a_i; both are 1-based. Writes n numbers into out[0..n-1]. */
void winning_moves(int n, const int* parent, const int* crates, int* out) {
    static int colour[60005], even[2][60005];
    int x[2] = {0, 0}, odd[2] = {0, 0};
    for (int i = 2; i <= n; i++) colour[i] = colour[parent[i]] ^ 1;
    for (int v = 1; v <= n; v++) x[colour[v] ^ 1] ^= crates[v];
    for (int v = 1; v <= n; v++) {
        int c = colour[v] ^ 1;
        if ((crates[v] ^ x[c]) < crates[v]) odd[c]++;
    }
    for (int i = 2; i <= n; i++) even[colour[i]][1] += good(crates, x[colour[i]], i, parent[i]);
    for (int i = 2; i <= n; i++) {
        int p = parent[i], c = colour[i];
        even[0][i] = even[0][p];
        even[1][i] = even[1][p];
        even[c][i] -= good(crates, x[c], i, p);
        even[c ^ 1][i] += good(crates, x[c ^ 1], p, i);
    }
    for (int r = 1; r <= n; r++) out[r - 1] = odd[colour[r]] + even[colour[r]][r];
}

int main(void) {
    static int parent[60005], crates[60005], out[60005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &crates[i]);
    winning_moves(n, parent, crates, out);
    for (int i = 0; i < n; i++) printf("%d%c", out[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
