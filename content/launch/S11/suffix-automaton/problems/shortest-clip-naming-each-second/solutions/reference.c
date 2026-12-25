#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int nx[200005][26], lk[200005], ln[200005], ep[100005], states = 1;
static int skp[100005], headm[100005], more[100005], startAt[100005], firstEnd[100005];
static char child[200005];

static void build(const char *s, int n) {
    lk[0] = -1;
    int last = 0;
    for (int e = 1; e <= n; e++) {
        int c = s[e - 1] - 'a', cur = states++, p = last;
        ln[cur] = ln[last] + 1;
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

static int find_free(int x) {
    while (skp[x] != x) { skp[x] = skp[skp[x]]; x = skp[x]; }
    return x;
}

void shortest_clips(const char *s, int n, int *best) {
    build(s, n);
    for (int v = 1; v < states; v++) child[lk[v]] = 1;
    for (int e = n; e >= 1; e--) {
        int v = ep[e];
        if (!child[v]) {
            int m = ln[lk[v]] + 1;
            startAt[e] = e - m + 1; // viz: unique
            more[e] = headm[m];
            headm[m] = e;
        }
    }
    for (int i = 0; i <= n + 1; i++) skp[i] = i;
    for (int i = 1; i <= n; i++) best[i] = n;
    for (int m = 1; m <= n; m++)
        for (int e = headm[m]; e != 0; e = more[e])
            for (int i = find_free(e - m + 1); i <= e; i = find_free(i + 1)) {
                best[i] = m;
                skp[i] = i + 1;
            }
    const int far = 1000000000;
    for (int i = 0; i <= n + 1; i++) firstEnd[i] = far;
    for (int e = 1; e <= n; e++)
        if (startAt[e] && e < firstEnd[startAt[e]]) firstEnd[startAt[e]] = e;
    int after = far;
    for (int i = n; i >= 1; i--) {
        if (after - i + 1 < best[i]) best[i] = after - i + 1;
        if (firstEnd[i] < after) after = firstEnd[i];
    }
    int before = -far;
    for (int i = 1; i <= n; i++) {
        if (i - before + 1 < best[i]) best[i] = i - before + 1;
        if (startAt[i] > before && startAt[i]) before = startAt[i];
    }
}

int main(void) {
    static char s[100005];
    static int best[100005];
    if (scanf("%100000s", s) != 1) return 0;
    int n = strlen(s);
    shortest_clips(s, n, best);
    for (int i = 1; i <= n; i++) printf("%d ", best[i]);
    printf("\n");
    return 0;
}
