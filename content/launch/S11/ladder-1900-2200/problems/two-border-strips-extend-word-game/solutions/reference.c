#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int lnk[100005], len_of[100005], go_to[100005][26], grundy[100005], order_of[100005], bucket[50005];

static void census(const char* word, long long words[28]) {
    int n = strlen(word), states = 1, last = 0;
    memset(go_to[0], 0, sizeof(go_to[0]));
    lnk[0] = -1;
    len_of[0] = 0;
    for (int i = 0; i < n; i++) {
        int c = word[i] - 'a', cur = states++;
        memset(go_to[cur], 0, sizeof(go_to[cur]));
        len_of[cur] = len_of[last] + 1;
        lnk[cur] = 0;
        int p = last;
        while (p >= 0 && !go_to[p][c]) {
            go_to[p][c] = cur;
            p = lnk[p];
        }
        if (p >= 0) {
            int q = go_to[p][c];
            if (len_of[p] + 1 == len_of[q]) lnk[cur] = q;
            else {
                int clone = states++;
                len_of[clone] = len_of[p] + 1;
                lnk[clone] = lnk[q];
                memcpy(go_to[clone], go_to[q], sizeof(go_to[q]));
                while (p >= 0 && go_to[p][c] == q) {
                    go_to[p][c] = clone;
                    p = lnk[p];
                }
                lnk[q] = lnk[cur] = clone;
            }
        }
        last = cur;
    }
    memset(bucket, 0, sizeof(bucket));
    for (int s = 0; s < states; s++) bucket[len_of[s]]++;
    for (int l = 1; l <= n; l++) bucket[l] += bucket[l - 1];
    for (int s = 0; s < states; s++) order_of[--bucket[len_of[s]]] = s;
    for (int i = states - 1; i >= 0; i--) {
        int state = order_of[i];
        int seen = 0;
        for (int c = 0; c < 26; c++)
            if (go_to[state][c]) seen |= 1 << grundy[go_to[state][c]];
        int g = 0;
        while (seen >> g & 1) g++;
        grundy[state] = g;
        if (state) words[g] += len_of[state] - len_of[lnk[state]];
    }
}

long long winning_pairs(const char* a, const char* b) {
    long long first[28] = {0}, second[28] = {0};
    census(a, first);
    census(b, second);
    long long na = 0, nb = 0, equal = 0;
    for (int g = 0; g < 28; g++) {
        na += first[g];
        nb += second[g];
        equal += first[g] * second[g];
    }
    return na * nb - equal;
}

int main(void) {
    static char a[50005], b[50005];
    if (scanf("%50004s %50004s", a, b) != 2) return 0;
    printf("%lld\n", winning_pairs(a, b));
    return 0;
}
