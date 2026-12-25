#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int small(int a, int shut, long long lost, long long total, const int* tin, const int* sz, const long long* pref) {
    long long held = pref[tin[a] + sz[a]] - pref[tin[a]];
    if (shut && tin[a] <= tin[shut] && tin[shut] < tin[a] + sz[a]) held -= lost;
    return 2 * held <= total;
}

void meeting_junctions(int n, int q, const int* par, const int* w, const int* v, const int* u, int* answers) {
    int* sz = (int*)malloc((n + 1) * sizeof(int));
    int* tin = (int*)calloc(n + 1, sizeof(int));
    int* slot = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n, sizeof(int));
    for (int i = 0; i <= n; i++) sz[i] = 1;
    for (int i = n; i > 1; i--) sz[par[i]] += sz[i];
    slot[1] = 1;
    order[0] = 1;
    for (int i = 2; i <= n; i++) {
        tin[i] = slot[par[i]];
        slot[par[i]] += sz[i];
        slot[i] = tin[i] + 1;
        order[tin[i]] = i;
    }
    long long* pref = (long long*)calloc(n + 1, sizeof(long long));
    for (int t = 0; t < n; t++) pref[t + 1] = pref[t] + w[order[t]];
    int levels = 1;
    while ((1 << levels) <= n) levels++;
    int* up[20];
    for (int j = 0; j < levels; j++) {
        up[j] = (int*)malloc((n + 1) * sizeof(int));
        for (int i = 0; i <= n; i++) up[j][i] = j == 0 ? par[i] : up[j - 1][up[j - 1][i]];
    }
    for (int k = 0; k < q; k++) {
        int top = v[k], shut = u[k];
        long long lost = shut ? pref[tin[shut] + sz[shut]] - pref[tin[shut]] : 0;
        long long total = pref[tin[top] + sz[top]] - pref[tin[top]] - lost;
        if (total == 0) {
            answers[k] = top;
            continue;
        }
        long long target = pref[tin[top]] + total / 2 + 1;
        if (shut && target > pref[tin[shut]]) target += lost;
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (pref[mid] < target) lo = mid + 1;
            else hi = mid;
        }
        int x = order[lo - 1];
        if (small(x, shut, lost, total, tin, sz, pref)) {
            for (int j = levels - 1; j >= 0; j--) {
                int a = up[j][x];
                if (a && small(a, shut, lost, total, tin, sz, pref)) x = a;
            }
            x = par[x];
        }
        answers[k] = x;
    }
    for (int j = 0; j < levels; j++) free(up[j]);
    free(sz);
    free(tin);
    free(slot);
    free(order);
    free(pref);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* par = (int*)calloc(n + 1, sizeof(int));
    int* w = (int*)calloc(n + 1, sizeof(int));
    int* v = (int*)malloc(q * sizeof(int));
    int* u = (int*)malloc(q * sizeof(int));
    int* answers = (int*)malloc(q * sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &par[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &w[i]);
    for (int k = 0; k < q; k++) scanf("%d %d", &v[k], &u[k]);
    meeting_junctions(n, q, par, w, v, u, answers);
    for (int k = 0; k < q; k++) printf("%d\n", answers[k]);
    free(par);
    free(w);
    free(v);
    free(u);
    free(answers);
    return 0;
}
