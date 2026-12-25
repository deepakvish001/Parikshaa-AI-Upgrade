#include <bits/stdc++.h>
using namespace std;

vector<string> gameResults(int k, const vector<string>& words, const vector<string>& openings) {
    vector<array<int, 6>> go(1);
    go[0].fill(0);
    vector<char> bad(1, 0);
    for (const string& word : words) {
        int u = 0;
        for (char ch : word) {
            int c = ch - 'a';
            if (!go[u][c]) {
                go[u][c] = go.size();
                go.push_back({});
                bad.push_back(0);
            }
            u = go[u][c];
        }
        bad[u] = 1;
    }
    int size = go.size();
    vector<int> fail(size, 0), order(1, 0);
    for (size_t at = 0; at < order.size(); at++) {
        int u = order[at];
        if (u) bad[u] |= bad[fail[u]];
        for (int c = 0; c < k; c++) {
            int v = go[u][c];
            if (v) {
                fail[v] = u ? go[fail[u]][c] : 0;
                order.push_back(v);
            } else if (u) {
                go[u][c] = go[fail[u]][c];
            }
        }
    }
    vector<vector<int>> back(size);
    vector<int> left(size, 0), turns(size, 0), queue_;
    vector<char> wins(size, 0);
    for (int u = 0; u < size; u++) {
        if (bad[u]) continue;
        for (int c = 0; c < k; c++) {
            int v = go[u][c];
            if (!bad[v]) {
                left[u]++;
                back[v].push_back(u);
            }
        }
        if (!left[u]) {
            turns[u] = 1;
            queue_.push_back(u);
        }
    }
    for (size_t at = 0; at < queue_.size(); at++) {
        int v = queue_[at];
        for (int u : back[v]) {
            if (turns[u]) continue;
            if (!wins[v]) {
                wins[u] = 1;
                turns[u] = turns[v] + 1;  // viz: win
                queue_.push_back(u);
            } else if (--left[u] == 0) {
                turns[u] = turns[v] + 1;  // viz: lose
                queue_.push_back(u);
            }
        }
    }
    vector<string> answers;
    for (const string& tune : openings) {
        int u = 0;
        for (char ch : tune) u = go[u][ch - 'a'];
        if (!turns[u]) answers.push_back("FOREVER");
        else answers.push_back((wins[u] ? "WIN " : "LOSE ") + to_string(turns[u]));
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, m, q;
    cin >> k >> m >> q;
    vector<string> words(m), openings(q);
    for (auto& word : words) cin >> word;
    for (auto& tune : openings) cin >> tune;
    for (const string& line : gameResults(k, words, openings)) cout << line << '\n';
    return 0;
}
