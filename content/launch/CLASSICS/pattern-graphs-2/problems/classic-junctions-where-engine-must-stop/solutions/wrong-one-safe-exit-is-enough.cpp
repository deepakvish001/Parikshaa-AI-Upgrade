#include <bits/stdc++.h>
using namespace std;

// tracks holds pairs {u, v}. Return the safe junctions in increasing order.
vector<int> safeJunctions(int n, const vector<pair<int, int>>& tracks) {
    vector<int> left(n + 1, 0);
    vector<vector<int>> back(n + 1);
    for (auto& t : tracks) {
        left[t.first]++;
        back[t.second].push_back(t.first);
    }
    vector<int> order;
    for (int j = 1; j <= n; j++)
        if (left[j] == 0) order.push_back(j);
    for (size_t head = 0; head < order.size(); head++) {
        int at = order[head];  // viz: take
        for (int u : back[at]) {
            left[u]--;  // viz: drop
            if (left[u] >= 0) { left[u] = -1000000; order.push_back(u); }
        }
    }
    vector<int> found;
    for (int j = 1; j <= n; j++)
        if (left[j] <= 0) found.push_back(j);
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> tracks(m);
    for (auto& t : tracks) cin >> t.first >> t.second;
    vector<int> found = safeJunctions(n, tracks);
    cout << found.size() << '\n';
    for (size_t i = 0; i < found.size(); i++) cout << (i ? " " : "") << found[i];
    cout << '\n';
    return 0;
}
