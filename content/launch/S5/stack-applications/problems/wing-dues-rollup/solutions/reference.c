#include <stdio.h>

/* The juniors of v are kid[start[v]], ..., kid[start[v + 1] - 1], in increasing order. */
static int par[40005], start[40005], kid[40005], fill_pos[40005];
static long long tot[40005];
static int sv[40005], sk[40005];
static int out_v[40005];
static long long out_t[40005];

/* Postorder with our own stack of frames (v, k): v has already handled her first k juniors.
   tot[v] starts as v's own dues and collects the totals of her juniors. */
void report_order(int n) {
    int sz = 0, cnt = 0;
    sv[sz] = 1;
    sk[sz] = 0;
    sz++;
    while (sz > 0) {
        int v = sv[sz - 1], k = sk[sz - 1];
        if (start[v] + k < start[v + 1]) {
            sk[sz - 1] = k + 1;
            sv[sz] = kid[start[v] + k];
            sk[sz] = 0;
            sz++;
        } else {
            sz--;
            out_v[cnt] = v;
            out_t[cnt] = tot[v];
            cnt++;
            if (v != 1) tot[par[v]] += tot[v];
        }
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 2; i <= n; i++) {
        scanf("%d", &par[i]);
        start[par[i] + 1]++;
    }
    for (int v = 1; v <= n + 1; v++) start[v] += start[v - 1];
    for (int v = 0; v <= n + 1; v++) fill_pos[v] = start[v];
    for (int i = 2; i <= n; i++) kid[fill_pos[par[i]]++] = i;
    for (int i = 1; i <= n; i++) scanf("%lld", &tot[i]);
    report_order(n);
    for (int i = 0; i < n; i++) printf("%d %lld\n", out_v[i], out_t[i]);
    return 0;
}
