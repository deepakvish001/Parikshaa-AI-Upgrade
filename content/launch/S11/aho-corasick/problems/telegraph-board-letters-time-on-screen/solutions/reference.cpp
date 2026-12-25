#include <bits/stdc++.h>
using namespace std;

vector<long long> screenTime(const string& keys, const vector<string>& words) {
    vector<array<int, 26>> go(1);
    go[0].fill(0);
    vector<int> ends;
    for (const string& word : words) {
        int u = 0;
        for (char ch : word) {
            int c = ch - 'a';
            if (!go[u][c]) {
                go[u][c] = go.size();
                go.push_back({});
            }
            u = go[u][c];
        }
        ends.push_back(u);
    }
    vector<int> fail(go.size(), 0), order(1, 0);
    for (size_t at = 0; at < order.size(); at++) {
        int u = order[at];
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
    vector<long long> lived(go.size(), 0);
    vector<int> board(1, 0), born(1, 0);
    int n = keys.size();
    for (int t = 0; t < n; t++) {
        if (keys[t] == '<') {
            if (board.size() > 1) {
                lived[board.back()] += t - born.back();  // viz: erase
                board.pop_back();
                born.pop_back();
            }
        } else {
            board.push_back(go[board.back()][keys[t] - 'a']);
            born.push_back(t);  // viz: type
        }
    }
    for (size_t i = 1; i < board.size(); i++) lived[board[i]] += n - born[i];
    for (size_t i = order.size() - 1; i > 0; i--) lived[fail[order[i]]] += lived[order[i]];
    vector<long long> total;
    for (int e : ends) total.push_back(lived[e]);
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    string keys;
    cin >> n >> m >> keys;
    vector<string> words(m);
    for (auto& word : words) cin >> word;
    for (long long total : screenTime(keys, words)) cout << total << ' ';
    cout << '\n';
    return 0;
}
