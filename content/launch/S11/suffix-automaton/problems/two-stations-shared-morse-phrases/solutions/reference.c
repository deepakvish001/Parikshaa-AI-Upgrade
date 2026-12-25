#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int nx[200005][26], lk[200005], ln[200005], mk[200005], states = 1;

static int split_state(int p, int q, int c) {
    int cl = states++;
    memcpy(nx[cl], nx[q], sizeof nx[q]);
    ln[cl] = ln[p] + 1;
    lk[cl] = lk[q];
    mk[cl] = mk[q];
    while (p >= 0 && nx[p][c] == q) { nx[p][c] = cl; p = lk[p]; }
    lk[q] = cl;
    return cl;
}

static int extend_from(int last, int c) {
    int q = nx[last][c];
    if (q) return ln[q] == ln[last] + 1 ? q : split_state(last, q, c);
    int cur = states++, p = last;
    ln[cur] = ln[last] + 1;
    while (p >= 0 && !nx[p][c]) { nx[p][c] = cur; p = lk[p]; }
    if (p >= 0) {
        q = nx[p][c];
        lk[cur] = ln[q] == ln[p] + 1 ? q : split_state(p, q, c);
    }
    return cur;
}

void shared_counts(int q, const int *station, const char *letter, long long *out) {
    lk[0] = -1;
    int last[2] = {0, 0};
    long long total = 0;
    for (int i = 0; i < q; i++) {
        int side = station[i] - 1;
        int v = last[side] = extend_from(last[side], letter[i] - 'a');
        int bit = 1 << side;
        while (v > 0 && !(mk[v] & bit)) {
            mk[v] |= bit;
            if (mk[v] == 3) {
                total += ln[v] - ln[lk[v]]; // viz: both
            }
            v = lk[v];
        }
        out[i] = total;
    }
}

int main(void) {
    static int station[80005];
    static char letter[80005];
    static long long out[80005];
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int i = 0; i < q; i++)
        if (scanf("%d %c", &station[i], &letter[i]) != 2) return 0;
    shared_counts(q, station, letter, out);
    for (int i = 0; i < q; i++) printf("%lld\n", out[i]);
    return 0;
}
