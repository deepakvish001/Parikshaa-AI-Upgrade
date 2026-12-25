#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* tunnels[d - 1] = {u, v} of day d, trips[j] = {l, r, k}. Fills answer[0..q-1]. */
void first_days(int n, int m, const int (*tunnels)[2], int q, const int (*trips)[3], int* answer) {
    int never = m + 1;
    int* up = malloc((n + 1) * sizeof(int));
    int* when = malloc((n + 1) * sizeof(int));
    int* many = malloc((n + 1) * sizeof(int));
    int* joined = calloc(n + 1, sizeof(int));
    for (int i = 0; i <= n; i++) {
        up[i] = i;
        when[i] = never;
        many[i] = 1;
    }
    for (int day = 1; day <= m; day++) {
        int u = tunnels[day - 1][0], v = tunnels[day - 1][1];
        while (up[u] != u) u = up[u];
        while (up[v] != v) v = up[v];
        if (u == v) continue;
        if (many[u] > many[v]) {
            int t = u;
            u = v;
            v = t;
        }
        up[u] = v;
        many[v] += many[u];
        when[u] = day;
    }
    for (int i = 1; i < n; i++) {
        int a = i, b = i + 1, day = 0;
        while (a != b) {
            if (when[a] > when[b]) {
                int t = a;
                a = b;
                b = t;
            }
            day = when[a];
            if (day == never) break;
            a = up[a];
        }
        joined[i] = day;
    }
    /* version i of the tree counts the days joined[1..i] */
    int pool = n * 18 + 1, used = 1;
    int* lc = calloc(pool, sizeof(int));
    int* rc = calloc(pool, sizeof(int));
    int* cnt = calloc(pool, sizeof(int));
    int* root = calloc(n + 1, sizeof(int));
    for (int i = 1; i < n; i++) {
        int day = joined[i], old = root[i - 1], lo = 1, hi = never;
        root[i] = used;
        while (lo < hi) {
            int node = used++, mid = (lo + hi) / 2;
            cnt[node] = cnt[old] + 1;
            if (day <= mid) {
                lc[node] = used;
                rc[node] = rc[old];
                old = lc[old];
                hi = mid;
            } else {
                lc[node] = lc[old];
                rc[node] = used;
                old = rc[old];
                lo = mid + 1;
            }
        }
        cnt[used++] = cnt[old] + 1;
    }
    for (int j = 0; j < q; j++) {
        int l = trips[j][0], r = trips[j][1], need = r - l - trips[j][2];
        answer[j] = 0;
        if (need <= 0) continue;
        int a = root[l - 1], b = root[r - 1], lo = 1, hi = never;
        while (lo < hi) {
            int mid = (lo + hi) / 2, here = cnt[lc[b]] - cnt[lc[a]];
            if (need <= here) {
                a = lc[a];
                b = lc[b];
                hi = mid;
            } else {
                need -= here;
                a = rc[a];
                b = rc[b];
                lo = mid + 1;
            }
        }
        answer[j] = lo < never ? lo : -1;
    }
    free(up); free(when); free(many); free(joined);
    free(lc); free(rc); free(cnt); free(root);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int (*tunnels)[2] = malloc(m * sizeof(*tunnels));
    int (*trips)[3] = malloc(q * sizeof(*trips));
    for (int i = 0; i < m; i++) scanf("%d %d", &tunnels[i][0], &tunnels[i][1]);
    for (int j = 0; j < q; j++) scanf("%d %d %d", &trips[j][0], &trips[j][1], &trips[j][2]);
    int* answer = malloc(q * sizeof(int));
    first_days(n, m, (const int (*)[2])tunnels, q, (const int (*)[3])trips, answer);
    for (int j = 0; j < q; j++) printf("%d\n", answer[j]);
    return 0;
}
