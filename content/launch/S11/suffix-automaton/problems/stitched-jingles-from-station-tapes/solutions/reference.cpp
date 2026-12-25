#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
static int nx[200005][26], lk[200005], ln[200005], states;

int newState() {
    memset(nx[states], 0, sizeof nx[states]);
    return states++;
}

void build(const string &s) {
    states = 0;
    newState();
    lk[0] = -1;
    ln[0] = 0;
    int last = 0;
    for (char ch : s) {
        int c = ch - 'a', cur = newState(), p = last;
        ln[cur] = ln[last] + 1;
        lk[cur] = 0;
        while (p >= 0 && !nx[p][c]) { nx[p][c] = cur; p = lk[p]; }
        if (p >= 0) {
            int q = nx[p][c];
            if (ln[p] + 1 == ln[q]) lk[cur] = q;
            else {
                int cl = newState();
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

long long countJingles(const vector<string> &tapes) {
    long long jump[26] = {0}, total = 0;
    for (int i = (int)tapes.size() - 1; i >= 0; i--) {
        build(tapes[i]);
        int n = tapes[i].size();
        vector<int> cnt(n + 1, 0), order(states);
        for (int v = 0; v < states; v++) cnt[ln[v]]++;
        for (int j = 1; j <= n; j++) cnt[j] += cnt[j - 1];
        for (int v = 0; v < states; v++) order[--cnt[ln[v]]] = v;
        vector<long long> ways(states, 0);
        for (int j = states - 1; j >= 0; j--) {
            int v = order[j];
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

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    cin >> k;
    vector<string> tapes(k);
    for (auto &t : tapes) cin >> t;
    printf("%lld\n", countJingles(tapes));
}
