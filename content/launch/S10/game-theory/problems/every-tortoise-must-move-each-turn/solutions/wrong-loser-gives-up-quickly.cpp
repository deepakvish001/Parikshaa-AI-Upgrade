#include <bits/stdc++.h>
using namespace std;

// edges: {u, v}. rounds: bed lists. Return {winner, turns} for every round.
vector<pair<string, int>> judgeRounds(int n, const vector<pair<int, int>>& edges, const vector<vector<int>>& rounds) {
    vector<vector<int>> out(n + 1);
    vector<int> into(n + 1, 0), order, rem(n + 1, 0);
    for (auto& e : edges) {
        out[e.first].push_back(e.second);
        into[e.second]++;
    }
    for (int v = 1; v <= n; v++)
        if (!into[v]) order.push_back(v);
    for (size_t i = 0; i < order.size(); i++)
        for (int v : out[order[i]])
            if (--into[v] == 0) order.push_back(v);
    for (int i = n - 1; i >= 0; i--) {
        int u = order[i], lowEven = -1, high = -1;
        for (int v : out[u]) {
            if (rem[v] % 2 == 0 && (lowEven < 0 || rem[v] < lowEven)) lowEven = rem[v];
            if (high < 0 || rem[v] < high) high = rem[v];
        }
        if (lowEven >= 0) rem[u] = 1 + lowEven;  // viz: fast
        else if (high >= 0) rem[u] = 1 + high;  // viz: slow
        else rem[u] = 0;  // viz: stuck
    }
    vector<pair<string, int>> answer;
    for (auto& beds : rounds) {
        int turns = rem[beds[0]];
        for (int b : beds)
            if (rem[b] < turns) turns = rem[b];
        answer.push_back({turns % 2 ? "Asha" : "Bharat", turns});
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<pair<int, int>> edges(m);
    for (auto& e : edges) cin >> e.first >> e.second;
    vector<vector<int>> rounds(q);
    for (auto& beds : rounds) {
        int k;
        cin >> k;
        beds.resize(k);
        for (int& b : beds) cin >> b;
    }
    for (auto& r : judgeRounds(n, edges, rounds)) cout << r.first << ' ' << r.second << '\n';
    return 0;
}
