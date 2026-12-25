#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int nx[200005][26], lk[200005], ln[200005], cnt_[200005], ep[100005], up[17][200005], states = 1;
static int bucket[100005], order_[200005], top_[200005];

static void build(const char *s, int n) {
    lk[0] = -1;
    int last = 0;
    for (int e = 1; e <= n; e++) {
        int c = s[e - 1] - 'a', cur = states++, p = last;
        ln[cur] = ln[last] + 1;
        cnt_[cur] = 1;
        while (p >= 0 && !nx[p][c]) { nx[p][c] = cur; p = lk[p]; }
        if (p >= 0) {
            int q = nx[p][c];
            if (ln[p] + 1 == ln[q]) lk[cur] = q;
            else {
                int cl = states++;
                memcpy(nx[cl], nx[q], sizeof nx[q]);
                ln[cl] = ln[p] + 1;
                lk[cl] = lk[q];
                while (p >= 0 && nx[p][c] == q) { nx[p][c] = cl; p = lk[p]; }
                lk[q] = lk[cur] = cl;
            }
        }
        last = cur;
        ep[e] = cur;
    }
}

void duel_scores(const char *s, int n, int q, const int *l, const int *r, int *out) {
    build(s, n);
    for (int v = 0; v < states; v++) bucket[ln[v]]++;
    for (int i = 1; i <= n; i++) bucket[i] += bucket[i - 1];
    for (int v = 0; v < states; v++) order_[--bucket[ln[v]]] = v;
    for (int i = states - 1; i > 0; i--) cnt_[lk[order_[i]]] += cnt_[order_[i]];
    for (int i = states - 1; i > 0; i--) {
        int v = order_[i], u = lk[v];
        int got = (ln[v] - ln[u]) % 2 ? cnt_[v] - top_[v] : top_[v];
        if (got > top_[u]) top_[u] = got;
    }
    for (int v = 1; v < states; v++) up[0][v] = lk[v];
    for (int k = 1; k < 17; k++)
        for (int v = 0; v < states; v++) up[k][v] = up[k - 1][up[k - 1][v]];
    for (int i = 0; i < q; i++) {
        int size = r[i] - l[i] + 1, v = ep[r[i]];
        for (int k = 16; k >= 0; k--)
            if (ln[up[k][v]] >= size) v = up[k][v];
        int odd = (ln[v] - size) % 2;
        out[i] = odd ? cnt_[v] - top_[v] : top_[v]; // viz: round
    }
}

int main(void) {
    static char s[100005];
    static int l[50005], r[50005], out[50005];
    int q;
    if (scanf("%100000s %d", s, &q) != 2) return 0;
    for (int i = 0; i < q; i++)
        if (scanf("%d %d", &l[i], &r[i]) != 2) return 0;
    duel_scores(s, strlen(s), q, l, r, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    return 0;
}
