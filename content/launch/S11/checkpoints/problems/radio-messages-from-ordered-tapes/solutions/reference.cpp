#include <bits/stdc++.h>
using namespace std;

// tapes are given in order. Return the number of different messages modulo 1000000007.
int countMessages(const vector<string>& tapes) {
    const long long MOD = 1000000007;
    size_t longest = 0;
    for (const string& s : tapes) longest = max(longest, s.size());
    int cap = 2 * (int)longest + 2;
    vector<array<int, 26>> go(cap);
    vector<int> link(cap), len(cap), order(cap), cnt(longest + 2);
    vector<long long> ways(cap), first(26, 0);
    long long total = 0;
    for (int i = (int)tapes.size() - 1; i >= 0; i--) {
        const string& tape = tapes[i];
        int states = 1, last = 0;
        go[0].fill(0);
        link[0] = -1;
        len[0] = 0;
        for (char ch : tape) {
            int c = ch - 'a', cur = states++;
            go[cur].fill(0);
            len[cur] = len[last] + 1;
            link[cur] = 0;
            int p = last;
            while (p >= 0 && !go[p][c]) {
                go[p][c] = cur;
                p = link[p];
            }
            if (p >= 0) {
                int q = go[p][c];
                if (len[q] == len[p] + 1) {
                    link[cur] = q;
                } else {
                    int clone = states++;
                    go[clone] = go[q];
                    len[clone] = len[p] + 1;
                    link[clone] = link[q];
                    while (p >= 0 && go[p][c] == q) {
                        go[p][c] = clone;
                        p = link[p];
                    }
                    link[q] = link[cur] = clone;
                }
            }
            last = cur;
        }
        int n = tape.size();
        fill(cnt.begin(), cnt.begin() + n + 1, 0);
        for (int v = 0; v < states; v++) cnt[len[v]]++;
        for (int s = n - 1; s >= 0; s--) cnt[s] += cnt[s + 1];
        for (int v = 0; v < states; v++) order[--cnt[len[v]]] = v;
        for (int at = 0; at < states; at++) {
            int v = order[at];
            long long value = 1 + total;
            for (int c = 0; c < 26; c++)
                if (go[v][c]) value += ways[go[v][c]] - first[c];
            ways[v] = ((value % MOD) + MOD) % MOD;  // viz: state
        }
        for (int c = 0; c < 26; c++)
            if (go[0][c]) {
                total = (total + ways[go[0][c]] - first[c] + MOD) % MOD;
                first[c] = ways[go[0][c]];
            }
    }
    return (total + 1) % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    cin >> k;
    vector<string> tapes(k);
    for (auto& s : tapes) cin >> s;
    cout << countMessages(tapes) << '\n';
    return 0;
}
