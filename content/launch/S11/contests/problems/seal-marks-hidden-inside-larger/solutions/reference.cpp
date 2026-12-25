#include <bits/stdc++.h>
using namespace std;

// Return, for each word, the number of its circles that are left.
vector<int> seenStamps(const string& s, const vector<string>& words) {
    vector<array<int, 26>> go(1);
    go[0].fill(0);
    vector<int> own(1, -1);
    for (int k = 0; k < (int)words.size(); k++) {
        int v = 0;
        for (char c : words[k]) {
            if (!go[v][c - 'a']) {
                go[v][c - 'a'] = go.size();
                go.push_back(array<int, 26>());
                go.back().fill(0);
                own.push_back(-1);
            }
            v = go[v][c - 'a'];
        }
        own[v] = k;
    }
    vector<int> fail(go.size(), 0), order;
    for (int c = 0; c < 26; c++)
        if (go[0][c]) order.push_back(go[0][c]);
    for (size_t h = 0; h < order.size(); h++) {
        int v = order[h];
        if (own[v] < 0) own[v] = own[fail[v]];
        for (int c = 0; c < 26; c++) {
            int u = go[v][c];
            if (u) {
                fail[u] = go[fail[v]][c];
                order.push_back(u);
            } else {
                go[v][c] = go[fail[v]][c];
            }
        }
    }
    int m = s.size(), state = 0;
    vector<int> found(m);
    for (int i = 0; i < m; i++) {
        state = go[state][s[i] - 'a'];
        found[i] = own[state];
    }
    vector<int> result(words.size(), 0);
    int left = m;
    for (int i = m - 1; i >= 0; i--) {
        int k = found[i];  // viz: look
        if (k >= 0 && i - (int)words[k].size() + 1 < left) {
            left = i - (int)words[k].size() + 1;
            result[k]++;
        }
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    int n;
    cin >> s >> n;
    vector<string> words(n);
    for (auto& w : words) cin >> w;
    for (int x : seenStamps(s, words)) cout << x << ' ';
    cout << '\n';
    return 0;
}
