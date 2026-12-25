#include <bits/stdc++.h>
using namespace std;

// pairs holds the friendships. Return {evenings, remaining}.
pair<int, int> nightShift(int n, int k, const vector<pair<int, int>>& pairs) {
    vector<vector<int>> friends(n + 1);
    for (auto& [a, b] : pairs) {
        friends[a].push_back(b);
        friends[b].push_back(a);
    }
    vector<int> degree(n + 1, 0), leaving;
    for (int v = 1; v <= n; v++) {
        degree[v] = friends[v].size();
        if (degree[v] < k) leaving.push_back(v);
    }
    int evenings = 0, gone = 0;
    while (!leaving.empty()) {
        evenings++;
        gone += leaving.size();
        vector<int> later;
        for (int v : leaving)
            for (int f : friends[v]) {
                degree[f]--;  // viz: lose
                if (degree[f] == k - 1) later.push_back(f);
            }
        leaving = later;
    }
    return {evenings, n - gone};
}

int main() {
    int n, m, k;
    cin >> n >> m >> k;
    vector<pair<int, int>> pairs(m);
    for (auto& p : pairs) cin >> p.first >> p.second;
    auto [evenings, remain] = nightShift(n, k, pairs);
    cout << evenings << ' ' << remain << '\n';
    return 0;
}
