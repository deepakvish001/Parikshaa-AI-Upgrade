#include <bits/stdc++.h>
using namespace std;

// belts holds {a, b}; check[0] is about station 1.
long long inspectedRoutes(int n, const vector<pair<int, int>>& belts, const string& check) {
    const long long MOD = 1000000007;
    vector<vector<int>> graph(n + 1);
    vector<int> waiting(n + 1, 0), order;
    for (auto& [a, b] : belts) {
        graph[a].push_back(b);
        waiting[b]++;
    }
    vector<long long> raw(n + 1, 0), safe(n + 1, 0);
    raw[1] = 1;
    for (int v = 1; v <= n; v++)
        if (waiting[v] == 0) order.push_back(v);
    for (size_t h = 0; h < order.size(); h++) {
        int u = order[h];
        if (check[u - 1] == '1') {
            safe[u] = (safe[u] + raw[u]) % MOD;  // viz: station
            raw[u] = 0;
        }
        for (int v : graph[u]) {
            raw[v] = (raw[v] + raw[u]) % MOD;
            safe[v] = (safe[v] + safe[u]) % MOD;
            if (--waiting[v] == 0) order.push_back(v);
        }
    }
    return safe[n];
}

int main() {
    int n, m;
    string check;
    cin >> n >> m >> check;
    vector<pair<int, int>> belts(m);
    for (auto& b : belts) cin >> b.first >> b.second;
    cout << inspectedRoutes(n, belts, check) << '\n';
    return 0;
}
