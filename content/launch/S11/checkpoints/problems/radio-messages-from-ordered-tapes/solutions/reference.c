#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int go[200005][26], link_[200005], len_[200005], order_[200005], cnt_[100005];
static long long ways[200005];
/* tapes[0..k-1] are given in order. Return the number of different messages modulo 1000000007. */
int count_messages(int k, char** tapes) {
    const long long MOD = 1000000007;
    long long first[26] = {0}, total = 0;
    for (int i = k - 1; i >= 0; i--) {
        const char* tape = tapes[i];
        int states = 1, last = 0, n = strlen(tape);
        memset(go[0], 0, sizeof(go[0]));
        link_[0] = -1;
        len_[0] = 0;
        for (int at = 0; at < n; at++) {
            int c = tape[at] - 'a', cur = states++;
            memset(go[cur], 0, sizeof(go[cur]));
            len_[cur] = len_[last] + 1;
            link_[cur] = 0;
            int p = last;
            while (p >= 0 && !go[p][c]) {
                go[p][c] = cur;
                p = link_[p];
            }
            if (p >= 0) {
                int q = go[p][c];
                if (len_[q] == len_[p] + 1) {
                    link_[cur] = q;
                } else {
                    int clone = states++;
                    memcpy(go[clone], go[q], sizeof(go[q]));
                    len_[clone] = len_[p] + 1;
                    link_[clone] = link_[q];
                    while (p >= 0 && go[p][c] == q) {
                        go[p][c] = clone;
                        p = link_[p];
                    }
                    link_[q] = clone;
                    link_[cur] = clone;
                }
            }
            last = cur;
        }
        for (int s = 0; s <= n; s++) cnt_[s] = 0;
        for (int v = 0; v < states; v++) cnt_[len_[v]]++;
        for (int s = n - 1; s >= 0; s--) cnt_[s] += cnt_[s + 1];
        for (int v = 0; v < states; v++) order_[--cnt_[len_[v]]] = v;
        for (int at = 0; at < states; at++) {
            int v = order_[at];
            long long value = 1 + total;
            for (int c = 0; c < 26; c++)
                if (go[v][c]) value += ways[go[v][c]] - first[c];
            ways[v] = ((value % MOD) + MOD) % MOD;
        }
        for (int c = 0; c < 26; c++)
            if (go[0][c]) {
                total = (total + ways[go[0][c]] - first[c] + MOD) % MOD;
                first[c] = ways[go[0][c]];
            }
    }
    return (int)((total + 1) % MOD);
}

int main(void) {
    static char buffer[100005];
    int k;
    if (scanf("%d", &k) != 1) return 0;
    char** tapes = (char**)malloc(k * sizeof(char*));
    for (int i = 0; i < k; i++) {
        if (scanf("%100000s", buffer) != 1) return 0;
        tapes[i] = (char*)malloc(strlen(buffer) + 1);
        strcpy(tapes[i], buffer);
    }
    printf("%d\n", count_messages(k, tapes));
    return 0;
}
