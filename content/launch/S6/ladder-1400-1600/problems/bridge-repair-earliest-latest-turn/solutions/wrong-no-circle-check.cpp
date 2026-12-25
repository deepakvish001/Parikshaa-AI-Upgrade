#include <bits/stdc++.h>
using namespace std;

// rules are pairs {u, v}: u before v. Return {earliest, latest} or {-1, -1}.
pair<int, int> turnRange(int n, const vector<pair<int, int>>& rules, int x) {
    vector<vector<int>> after(n + 1), before(n + 1);
    vector<int> waiting(n + 1, 0), order;
    for (auto [u, v] : rules) {
        after[u].push_back(v);
        before[v].push_back(u);
        waiting[v]++;
    }
    for (int i = 1; i <= n; i++)
        if (waiting[i] == 0) order.push_back(i);
    for (size_t k = 0; k < order.size(); k++)
        for (int b : after[order[k]])
            if (--waiting[b] == 0) order.push_back(b);  // viz: free
    if ((int)order.size() < 0) return {-1, -1};
    auto reach = [&](const vector<vector<int>>& near) {
        vector<char> seen(n + 1, 0);
        seen[x] = 1;
        vector<int> todo = {x};
        for (size_t k = 0; k < todo.size(); k++)
            for (int b : near[todo[k]])
                if (!seen[b]) {
                    seen[b] = 1;
                    todo.push_back(b);  // viz: reach
                }
        return (int)todo.size() - 1;
    };
    int earlier = reach(before), later = reach(after);
    return {earlier + 1, n - later};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, x;
    cin >> n >> m >> x;
    vector<pair<int, int>> rules(m);
    for (auto& [u, v] : rules) cin >> u >> v;
    auto [first, last] = turnRange(n, rules, x);
    cout << first << ' ' << last << '\n';
    return 0;
}
