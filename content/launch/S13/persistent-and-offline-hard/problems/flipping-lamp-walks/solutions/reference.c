#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* tunnels[d - 1] = {u, v} of day d, miners[j] = {a, b}. Fills answer[0..q-1]. */
void lamp_days(int n, int m, const int (*tunnels)[2], int q, const int (*miners)[2], int* answer) {
    int* lo = malloc(q * sizeof(int));
    int* hi = malloc(q * sizeof(int)); /* day m + 1 means never */
    int* up = malloc((n + 1) * sizeof(int));
    int* side = malloc((n + 1) * sizeof(int));
    int* many = malloc((n + 1) * sizeof(int));
    int* odd = malloc((n + 1) * sizeof(int));
    int* head = malloc((m + 1) * sizeof(int));
    int* link = malloc(q * sizeof(int));
    for (int j = 0; j < q; j++) {
        lo[j] = 1;
        hi[j] = m + 1;
    }
    while (1) {
        int busy = 0;
        for (int i = 0; i <= m; i++) head[i] = -1;
        for (int j = 0; j < q; j++) {
            if (lo[j] < hi[j]) {
                int mid = (lo[j] + hi[j]) / 2;
                link[j] = head[mid];
                head[mid] = j;
                busy = 1;
            }
        }
        if (!busy) break;
        for (int i = 0; i <= n; i++) {
            up[i] = i;
            side[i] = odd[i] = 0;
            many[i] = 1;
        }
        for (int day = 1; day <= m; day++) {
            int u = tunnels[day - 1][0], v = tunnels[day - 1][1], p = 1;
            for (; up[u] != u; u = up[u]) p ^= side[u];
            for (; up[v] != v; v = up[v]) p ^= side[v];
            if (u == v) {
                if (p == 1) odd[u] = 1;
            } else {
                if (many[u] > many[v]) {
                    int t = u;
                    u = v;
                    v = t;
                }
                up[u] = v;
                side[u] = p;
                many[v] += many[u];
                if (odd[u]) odd[v] = 1;
            }
            for (int j = head[day]; j >= 0; j = link[j]) {
                int a = miners[j][0], b = miners[j][1];
                p = 0;
                for (; up[a] != a; a = up[a]) p ^= side[a];
                for (; up[b] != b; b = up[b]) p ^= side[b];
                if (a == b && (p == 1 || odd[a])) hi[j] = day;
                else lo[j] = day + 1;
            }
        }
    }
    for (int j = 0; j < q; j++) answer[j] = lo[j] <= m ? lo[j] : -1;
    free(lo); free(hi); free(up); free(side); free(many); free(odd); free(head); free(link);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int (*tunnels)[2] = malloc(m * sizeof(*tunnels));
    int (*miners)[2] = malloc(q * sizeof(*miners));
    for (int i = 0; i < m; i++) scanf("%d %d", &tunnels[i][0], &tunnels[i][1]);
    for (int j = 0; j < q; j++) scanf("%d %d", &miners[j][0], &miners[j][1]);
    int* answer = malloc(q * sizeof(int));
    lamp_days(n, m, (const int (*)[2])tunnels, q, (const int (*)[2])miners, answer);
    for (int j = 0; j < q; j++) printf("%d\n", answer[j]);
    return 0;
}
