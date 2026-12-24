#include <bits/stdc++.h>
using namespace std;

// Return the unavoidable rooms in walking order, or an empty vector if room n is cut off.
vector<int> mustPass(int n, const vector<pair<int, int>>& doors) {
    vector<vector<int>> adj(n + 1);
    for (auto [a, b] : doors) {
        adj[a].push_back(b);
        adj[b].push_back(a);
    }
    auto search = [&](int start) {
        vector<int> d(n + 1, -1), order = {start};
        d[start] = 0;
        for (size_t h = 0; h < order.size(); h++) {
            int u = order[h];
            for (int v : adj[u])
                if (d[v] < 0) {
                    d[v] = d[u] + 1;
                    order.push_back(v);
                }
        }
        return d;
    };
    vector<int> one = search(1), last = search(n), answer;
    int total = one[n];
    if (total < 0) return answer;
    vector<int> cnt(total + 1, 0), room(total + 1, 0);
    for (int u = 1; u <= n; u++) {
        if (one[u] >= 0 && one[u] + last[u] == total) {
            cnt[one[u]]++;  // viz: on
            room[one[u]] = u;
        }
    }
    for (int i = 0; i <= total; i++)
        if (cnt[i] == 1) answer.push_back(room[i]);
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> doors(m);
    for (auto& p : doors) cin >> p.first >> p.second;
    vector<int> rooms = mustPass(n, doors);
    if (rooms.empty()) {
        cout << -1 << '\n';
    } else {
        cout << rooms.size() << '\n';
        for (size_t i = 0; i < rooms.size(); i++) cout << (i ? " " : "") << rooms[i];
        cout << '\n';
    }
    return 0;
}
