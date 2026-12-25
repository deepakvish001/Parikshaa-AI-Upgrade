#include <bits/stdc++.h>
using namespace std;

// lanes holds {u, v, cost}. Return the largest profit.
long long bestProfit(int n, const vector<long long>& worth, const vector<array<int, 3>>& lanes) {
    vector<vector<pair<int, int>>> near(n + 1);
    for (const auto& l : lanes) {
        near[l[0]].push_back({l[1], l[2]});
        near[l[1]].push_back({l[0], l[2]});
    }
    vector<int> up(n + 1, 0), pay(n + 1, 0), order{1};
    for (int i = 0; i < (int)order.size(); i++) {
        int node = order[i];
        for (auto [other, cost] : near[node]) {
            if (other == up[node]) continue;
            up[other] = node;
            pay[other] = cost;
            order.push_back(other);
        }
    }
    vector<int> closed(n + 1, 0), alone(n + 1, 0), gain(n + 1, 0);
    for (int i = 1; i <= n; i++) alone[i] = worth[i - 1];
    for (int i = n - 1; i >= 1; i--) {
        int child = order[i], node = up[child];
        closed[node] += max(closed[child], (int)(alone[child] + gain[child]));
        gain[node] = max(gain[node], (int)(alone[child] - pay[child] - closed[child]));
        alone[node] += closed[child];  // viz: join
    }
    return max(closed[1], (int)(alone[1] + gain[1]));
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> worth(n);
    for (auto& w : worth) cin >> w;
    vector<array<int, 3>> lanes(n - 1);
    for (auto& l : lanes) cin >> l[0] >> l[1] >> l[2];
    cout << bestProfit(n, worth, lanes) << '\n';
    return 0;
}
