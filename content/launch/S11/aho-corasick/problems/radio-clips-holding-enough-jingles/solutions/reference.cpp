#include <bits/stdc++.h>
using namespace std;

long long countClips(const string& show, int k, const vector<string>& jingles) {
    vector<array<int, 26>> go(1);
    go[0].fill(0);
    vector<int> shortest(1, 0);
    for (const string& word : jingles) {
        int u = 0;
        for (char ch : word) {
            int c = ch - 'a';
            if (!go[u][c]) {
                go[u][c] = go.size();
                go.push_back({});
                shortest.push_back(0);
            }
            u = go[u][c];
        }
        shortest[u] = word.size();
    }
    vector<int> fail(go.size(), 0), order(1, 0);
    for (size_t at = 0; at < order.size(); at++) {
        int u = order[at];
        for (int c = 0; c < 26; c++) {
            int v = go[u][c];
            if (v) {
                fail[v] = u ? go[fail[u]][c] : 0;
                if (shortest[fail[v]]) shortest[v] = shortest[fail[v]];
                order.push_back(v);
            } else if (u) {
                go[u][c] = go[fail[u]][c];
            }
        }
    }
    int n = show.size();
    vector<int> first(n + 1, n);
    int u = 0;
    for (int end = 0; end < n; end++) {
        u = go[u][show[end] - 'a'];
        if (shortest[u]) {
            int start = end - shortest[u] + 1;  // viz: found
            first[start] = min(first[start], end);
        }
    }
    vector<int> jump(n + 2, n + 1);
    int best = n;
    for (int l = n - 1; l >= 0; l--) {
        best = min(best, first[l]);
        if (best < n) jump[l] = best + 1;  // viz: jump
    }
    vector<int> pos(n);
    for (int l = 0; l < n; l++) pos[l] = l;
    for (int left = k; left > 0;) {
        if (left & 1)
            for (int& x : pos) x = jump[x];
        left >>= 1;
        if (left > 0) {
            vector<int> twice(n + 2);
            for (int x = 0; x < n + 2; x++) twice[x] = jump[jump[x]];
            jump = twice;
        }
    }
    long long total = 0;
    for (int x : pos)
        if (x <= n) total += n - x + 1;
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    string show;
    cin >> n >> m >> k >> show;
    vector<string> jingles(m);
    for (auto& word : jingles) cin >> word;
    cout << countClips(show, k, jingles) << '\n';
    return 0;
}
