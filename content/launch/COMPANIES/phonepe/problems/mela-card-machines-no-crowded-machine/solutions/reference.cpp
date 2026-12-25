#include <bits/stdc++.h>
using namespace std;

// parent[i] and value[i] for stall i (index 0 unused). Return {total, machines}.
pair<long long, long long> placeMachines(int n, const vector<int>& parent, const vector<int>& value) {
    typedef pair<long long, long long> P;
    const P none = {LLONG_MIN, 0};
    vector<P> off(n + 1, P(0, 0)), alone(n + 1), gain(n + 1, none);
    for (int i = 1; i <= n; i++) alone[i] = P(value[i], -1);
    for (int v = n; v >= 1; v--) {
        P best = max(off[v], alone[v]);
        if (gain[v] != none) best = max(best, P(alone[v].first + gain[v].first, alone[v].second + gain[v].second));
        long long total = best.first;  // viz: stall
        if (v == 1) return {total, -best.second};
        int p = parent[v];
        P mine = off[v];
        // the parent without a machine takes the best child; with one, the child has none
        P step(alone[v].first - mine.first, alone[v].second - mine.second);
        alone[p].first += mine.first;
        alone[p].second += mine.second;
        off[p].first += best.first;
        off[p].second += best.second;
        gain[p] = max(gain[p], step);
    }
    return {0, 0};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> value(n + 1, 0), parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> value[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    auto [total, machines] = placeMachines(n, parent, value);
    cout << total << ' ' << machines << '\n';
    return 0;
}
