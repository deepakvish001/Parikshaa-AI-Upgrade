#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
static int nx[200005][26], lk[200005], ln[200005], states;
static int cnt[100005], order_[200005];
static long long ways[200005];

static int new_state(void) {
    memset(nx[states], 0, sizeof nx[states]);
    return states++;
}

static void build(const char *s) {
    states = 0;
    new_state();
    lk[0] = -1;
    ln[0] = 0;
    int last = 0;
    for (; *s; s++) {
        int c = *s - 'a', cur = new_state(), p = last;
        ln[cur] = ln[last] + 1;
        lk[cur] = 0;
        while (p >= 0 && !nx[p][c]) { nx[p][c] = cur; p = lk[p]; }
        if (p >= 0) {
            int q = nx[p][c];
            if (ln[p] + 1 == ln[q]) lk[cur] = q;
            else {
                int cl = new_state();
                memcpy(nx[cl], nx[q], sizeof nx[q]);
                ln[cl] = ln[p] + 1;
                lk[cl] = lk[q];
                while (p >= 0 && nx[p][c] == q) { nx[p][c] = cl; p = lk[p]; }
                lk[q] = lk[cur] = cl;
            }
        }
        last = cur;
    }
}

long long count_jingles(int k, char **tapes) {
    long long jump[26] = {0}, total = 0;
    for (int i = k - 1; i >= 0; i--) {
        build(tapes[i]);
        int n = strlen(tapes[i]);
        for (int j = 0; j <= n; j++) cnt[j] = 0;
        for (int v = 0; v < states; v++) cnt[ln[v]]++;
        for (int j = 1; j <= n; j++) cnt[j] += cnt[j - 1];
        for (int v = 0; v < states; v++) order_[--cnt[ln[v]]] = v;
        for (int j = states - 1; j >= 0; j--) {
            int v = order_[j];
            long long here = 1 + total;
            for (int c = 0; c < 26; c++)
                if (nx[v][c]) here += ways[nx[v][c]] - jump[c];
            ways[v] = ((here % MOD) + MOD) % MOD;
        }
        for (int c = 0; c < 26; c++)
            if (nx[0][c]) {
                total += ways[nx[0][c]] - jump[c];
                jump[c] = ways[nx[0][c]]; // viz: jump
            }
        total = ((total % MOD) + MOD) % MOD;
    }
    return total;
}

int main(void) {
    static char buffer[300005];
    static char *tapes[100005];
    int k, used = 0;
    if (scanf("%d", &k) != 1) return 0;
    for (int i = 0; i < k; i++) {
        tapes[i] = buffer + used;
        if (scanf("%100000s", tapes[i]) != 1) return 0;
        used += strlen(tapes[i]) + 1;
    }
    printf("%lld\n", count_jingles(k, tapes));
    return 0;
}
