#include <bits/stdc++.h>
using namespace std;

// par and len are indexed 1..n and used from 2. Return n times for starts 1..n.
vector<long long> warningTimes(int n, const vector<int>& par, const vector<int>& len) {
    vector<vector<pair<long long, int>>> values(n + 1);
    for (int v = n; v >= 2; v--) {
        sort(values[v].rbegin(), values[v].rend());
        long long best = 0;
        for (int i = 0; i < (int)values[v].size(); i++) best = ::max(best, values[v][i].first + i + 1);
        values[par[v]].push_back({len[v] + best, v});
    }
    vector<long long> above(n + 1, 0), answer(n);
    for (int v = 1; v <= n; v++) {
        auto& items = values[v];
        if (v > 1) items.push_back({above[v], 0});
        sort(items.rbegin(), items.rend());
        int m = items.size();
        vector<long long> after(m + 1, 0);
        for (int i = ::min(m, 2) - 1; i >= 0; i--) after[i] = ::max(after[i + 1], items[i].first + i + 1);
        answer[v - 1] = after[0];  // viz: start
        long long before = 0;
        for (int i = 0; i < m; i++) {
            int child = items[i].second;
            if (child) {
                above[child] = len[child] + ::max(before, after[i + 1] - 1);  // viz: down
            }
            before = ::max(before, items[i].first + i + 1);
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> par(n + 1), len(n + 1);
    for (int i = 2; i <= n; i++) cin >> par[i];
    for (int i = 2; i <= n; i++) cin >> len[i];
    vector<long long> answer = warningTimes(n, par, len);
    for (int i = 0; i < n; i++) cout << answer[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
