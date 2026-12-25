#include <bits/stdc++.h>
using namespace std;

// house[i] is the house of bill i + 1; rules holds {u, v}. Return {days, first} or {-1, 0}.
pair<int, int> planSittings(int k, const vector<int>& house, const vector<pair<int, int>>& rules) {
    int n = house.size();
    vector<vector<int>> after(n);
    vector<int> waiting(n, 0), order;
    for (auto [u, v] : rules) {
        after[u - 1].push_back(v - 1);
        waiting[v - 1]++;
    }
    for (int b = 0; b < n; b++)
        if (waiting[b] == 0) order.push_back(b);
    for (size_t i = 0; i < order.size(); i++)
        for (int v : after[order[i]])
            if (--waiting[v] == 0) order.push_back(v);
    if ((int)order.size() < n) return {-1, 0};
    pair<int, int> best = {INT_MAX, 0};
    for (int first = 1; first <= k; first++) {
        vector<int> day(n, 0);
        int last = 0;
        for (int u : order) {
            int ready = day[u];
            day[u] = ready + ((house[u] - first - ready) % k + k) % k;  // viz: bill
            last = max(last, day[u]);
            for (int v : after[u]) day[v] = max(day[v], day[u]);
        }
        if (last + 1 < best.first) best = {last + 1, first};
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<int> house(n);
    for (int& h : house) cin >> h;
    vector<pair<int, int>> rules(m);
    for (auto& r : rules) cin >> r.first >> r.second;
    auto [days, first] = planSittings(k, house, rules);
    if (days < 0) cout << -1 << '\n';
    else cout << days << ' ' << first << '\n';
    return 0;
}
