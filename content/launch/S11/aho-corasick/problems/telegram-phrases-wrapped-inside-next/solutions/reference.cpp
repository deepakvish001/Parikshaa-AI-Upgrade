#include <bits/stdc++.h>
using namespace std;

long long bestBundle(const vector<string>& words, const vector<int>& fee) {
    vector<array<int, 26>> go(1);
    go[0].fill(0);
    vector<int> price(1, 0), parent(1, 0);
    for (size_t i = 0; i < words.size(); i++) {
        int u = 0;
        for (char ch : words[i]) {
            int c = ch - 'a';
            if (!go[u][c]) {
                go[u][c] = go.size();
                go.push_back({});
                price.push_back(0);
                parent.push_back(u);
            }
            u = go[u][c];
        }
        price[u] = fee[i];
    }
    vector<int> fail(go.size(), 0), order(1, 0);
    vector<long long> ending(go.size(), 0), inside(go.size(), 0);
    long long answer = 0;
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
        if (u == 0) continue;
        int p = parent[u], f = fail[u];
        inside[u] = max(inside[p], ending[f]);
        long long total = price[u] ? price[u] + inside[p] : 0;  // viz: node
        ending[u] = max(total, ending[f]);
        answer = max(answer, total);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<string> words(m);
    vector<int> fee(m);
    for (int i = 0; i < m; i++) cin >> words[i] >> fee[i];
    cout << bestBundle(words, fee) << '\n';
    return 0;
}
