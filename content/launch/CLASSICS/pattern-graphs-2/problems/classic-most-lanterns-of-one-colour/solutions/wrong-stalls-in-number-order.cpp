#include <bits/stdc++.h>
using namespace std;

// s[i - 1] is the colour of stall i; each lane is {u, v}. Return the score, or -1.
int mostSameColour(int n, const string& s, const vector<pair<int, int>>& lanes) {
    vector<vector<int>> go(n + 1);
    vector<int> waiting(n + 1, 0), order;
    for (auto& [u, v] : lanes) {
        go[u].push_back(v);
        waiting[v]++;
    }
    vector<array<int, 26>> seen(n + 1, array<int, 26>{});
    for (int u = 1; u <= n; u++)
        if (waiting[u] == 0) order.push_back(u);
    int best = 0;
    for (size_t head = 0; head < order.size(); head++) {
        int u = order[head];
        int colour = s[u - 1] - 'a';
        seen[u][colour]++;
        best = std::max(best, seen[u][colour]);  // viz: take
        for (int v : go[u]) {
            for (int c = 0; c < 26; c++) seen[v][c] = std::max(seen[v][c], seen[u][c]);
            if (--waiting[v] == 0) order.push_back(v);
        }
    }
    if ((int)order.size() < n) return -1;
    vector<array<int, 26>> other(n + 1, array<int, 26>{});
    int top = 0;
    for (int u = 1; u <= n; u++) {
        other[u][s[u - 1] - 'a']++;
        top = std::max(top, other[u][s[u - 1] - 'a']);
        for (int v : go[u])
            for (int c = 0; c < 26; c++) other[v][c] = std::max(other[v][c], other[u][c]);
    }
    return top;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    string s;
    cin >> n >> m >> s;
    vector<pair<int, int>> lanes(m);
    for (auto& [u, v] : lanes) cin >> u >> v;
    cout << mostSameColour(n, s, lanes) << '\n';
    return 0;
}
