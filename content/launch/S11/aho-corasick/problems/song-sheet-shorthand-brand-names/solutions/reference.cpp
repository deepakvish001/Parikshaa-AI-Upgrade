#include <bits/stdc++.h>
using namespace std;

int countInSong(const vector<int>& a, const vector<int>& b, const vector<string>& words) {
    const int MOD = 1000000007;
    vector<array<int, 26>> go(1);
    go[0].fill(0);
    vector<int> own(1, 0);
    for (const string& word : words) {
        int u = 0;
        for (char ch : word) {
            int c = ch - 'a';
            if (!go[u][c]) {
                go[u][c] = go.size();
                go.push_back({});
                own.push_back(0);
            }
            u = go[u][c];
        }
        own[u]++;
    }
    int size = go.size();
    vector<int> fail(size, 0), order(1, 0);
    for (size_t at = 0; at < order.size(); at++) {
        int u = order[at];
        if (u) own[u] += own[fail[u]];
        for (int c = 0; c < 26; c++) {
            int v = go[u][c];
            if (v) {
                fail[v] = u ? go[fail[u]][c] : 0;
                order.push_back(v);
            } else if (u) {
                go[u][c] = go[fail[u]][c];
            }
        }
    }
    int s = a.size() - 1;
    vector<vector<int>> ends(s + 1);
    vector<vector<long long>> counts(s + 1);
    for (int i = 1; i <= s; i++) {
        ends[i].resize(size);
        counts[i].resize(size);
        for (int x = 0; x < size; x++) {
            if (a[i] == 0) {
                ends[i][x] = go[x][b[i]];  // viz: letter
                counts[i][x] = own[ends[i][x]];
            } else {
                int y = ends[a[i]][x];
                ends[i][x] = ends[b[i]][y];  // viz: join
                counts[i][x] = (counts[a[i]][x] + counts[b[i]][y]) % MOD;
            }
        }
    }
    return counts[s][0] % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int s, m;
    cin >> s >> m;
    vector<int> a(s + 1, 0), b(s + 1, 0);
    for (int i = 1; i <= s; i++) {
        string y;
        cin >> a[i] >> y;
        b[i] = a[i] == 0 ? y[0] - 'a' : stoi(y);
    }
    vector<string> words(m);
    for (auto& word : words) cin >> word;
    cout << countInSong(a, b, words) << '\n';
    return 0;
}
