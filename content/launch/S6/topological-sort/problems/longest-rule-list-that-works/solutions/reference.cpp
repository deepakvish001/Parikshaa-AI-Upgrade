#include <bits/stdc++.h>
using namespace std;

// Kahn on the first k rules; returns the order found (smallest first).
vector<int> orderFor(int n, const vector<pair<int, int>>& rules, int k) {
    vector<vector<int>> after(n + 1);
    vector<int> waiting(n + 1, 0), order;
    for (int i = 0; i < k; i++) {
        after[rules[i].first].push_back(rules[i].second);
        waiting[rules[i].second]++;
    }
    priority_queue<int, vector<int>, greater<int>> ready;
    for (int x = 1; x <= n; x++)
        if (waiting[x] == 0) ready.push(x);
    while (!ready.empty()) {
        int spot = ready.top();
        ready.pop();
        order.push_back(spot);  // viz: visit
        for (int v : after[spot])
            if (--waiting[v] == 0) ready.push(v);
    }
    return order;
}
// rules holds {u, v} in list order. Return k and fill order.
int longestPrefix(int n, const vector<pair<int, int>>& rules, vector<int>& order) {
    int low = 0, high = rules.size();
    while (low < high) {
        int mid = (low + high + 1) / 2;
        if ((int)orderFor(n, rules, mid).size() == n) low = mid;
        else high = mid - 1;
    }
    order = orderFor(n, rules, low);
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> rules(m);
    for (auto& r : rules) cin >> r.first >> r.second;
    vector<int> order;
    cout << longestPrefix(n, rules, order) << '\n';
    for (int x : order) cout << x << ' ';
    cout << '\n';
    return 0;
}
