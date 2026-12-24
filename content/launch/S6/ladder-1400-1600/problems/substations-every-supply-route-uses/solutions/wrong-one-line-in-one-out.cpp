#include <bits/stdc++.h>
using namespace std;

// lines are pairs {u, v}. Return false for no route; else fill critical in order.
bool mustPass(int n, const vector<pair<int, int>>& lines, vector<int>& critical) {
    vector<vector<int>> after(n + 1), before(n + 1);
    vector<int> waiting(n + 1, 0), order;
    for (auto [u, v] : lines) {
        after[u].push_back(v);
        before[v].push_back(u);
        waiting[v]++;
    }
    for (int i = 1; i <= n; i++)
        if (waiting[i] == 0) order.push_back(i);
    for (size_t k = 0; k < order.size(); k++)
        for (int b : after[order[k]])
            if (--waiting[b] == 0) order.push_back(b);
    auto reach = [&](int start, const vector<vector<int>>& near) {
        vector<char> seen(n + 1, 0);
        seen[start] = 1;
        vector<int> todo = {start};
        for (size_t k = 0; k < todo.size(); k++)
            for (int b : near[todo[k]])
                if (!seen[b]) {
                    seen[b] = 1;
                    todo.push_back(b);
                }
        return seen;
    };
    vector<char> from = reach(1, after), to = reach(n, before);
    if (!from[n]) return false;
    vector<int> route, place(n + 1, -1);
    for (int v : order)
        if (from[v] && to[v]) {
            place[v] = route.size();
            route.push_back(v);
        }
    int far = 0;
    for (int i = 0; i < (int)route.size(); i++) {
        int v = route[i];
        if (before[v].size() == 1 && after[v].size() == 1 && v != 1 && v != n) critical.push_back(v);
        for (int b : after[v])
            if (place[b] > far) far = place[b];  // viz: far
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> lines(m);
    for (auto& [u, v] : lines) cin >> u >> v;
    vector<int> critical;
    if (!mustPass(n, lines, critical)) {
        cout << -1 << '\n';
    } else {
        cout << critical.size();
        for (int v : critical) cout << ' ' << v;
        cout << '\n';
    }
    return 0;
}
