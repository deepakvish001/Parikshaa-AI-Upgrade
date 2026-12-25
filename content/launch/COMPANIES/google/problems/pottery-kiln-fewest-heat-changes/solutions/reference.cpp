#include <bits/stdc++.h>
using namespace std;

// heat[1..n] is 1 or 2; rules holds pairs {a, b}. Return the changes, or -1.
int fewestChanges(int n, const vector<int>& heat, const vector<pair<int, int>>& rules) {
    vector<vector<int>> after(n + 1);
    vector<int> waiting(n + 1, 0), order, low(n + 1), high(n + 1);
    for (auto [a, b] : rules) {
        after[a].push_back(b);
        waiting[b]++;
    }
    for (int j = 1; j <= n; j++) {
        if (waiting[j] == 0) order.push_back(j);
        low[j] = heat[j] == 1 ? 0 : 1;
        high[j] = heat[j] == 2 ? 0 : 1;
    }
    for (size_t at = 0; at < order.size(); at++) {
        int job = order[at];
        for (int nxt : after[job]) {
            int step = heat[job] == heat[nxt] ? 0 : 1;
            low[nxt] = max(low[nxt], low[job] + step);  // viz: push
            high[nxt] = max(high[nxt], high[job] + step);
            if (--waiting[nxt] == 0) order.push_back(nxt);
        }
    }
    if ((int)order.size() < n) return -1;
    return min(*max_element(low.begin() + 1, low.end()), *max_element(high.begin() + 1, high.end()));
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> heat(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> heat[i];
    vector<pair<int, int>> rules(m);
    for (auto& r : rules) cin >> r.first >> r.second;
    cout << fewestChanges(n, heat, rules) << '\n';
    return 0;
}
