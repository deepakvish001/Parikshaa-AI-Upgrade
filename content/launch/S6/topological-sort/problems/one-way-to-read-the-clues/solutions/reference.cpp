#include <bits/stdc++.h>
using namespace std;

// Return 0 if impossible, 1 if unique (fill order), 2 if many (fill step).
int readingOrder(int n, const vector<pair<int, int>>& rules, vector<int>& order, int& step) {
    vector<vector<int>> after(n + 1);
    vector<int> waiting(n + 1, 0), ready;
    for (auto [u, v] : rules) {
        after[u].push_back(v);
        waiting[v]++;
    }
    for (int x = 1; x <= n; x++)
        if (waiting[x] == 0) ready.push_back(x);
    step = 0;
    while (!ready.empty()) {
        if (ready.size() > 1 && step == 0) step = order.size() + 1;
        int note = ready.back();
        ready.pop_back();
        order.push_back(note);  // viz: read
        for (int v : after[note])
            if (--waiting[v] == 0) ready.push_back(v);
    }
    if ((int)order.size() < n) return 0;
    return step ? 2 : 1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> rules(m);
    for (auto& r : rules) cin >> r.first >> r.second;
    vector<int> order;
    int step = 0;
    int kind = readingOrder(n, rules, order, step);
    if (kind == 0) cout << "IMPOSSIBLE\n";
    else if (kind == 2) cout << "MANY " << step << '\n';
    else {
        cout << "UNIQUE\n";
        for (int x : order) cout << x << ' ';
        cout << '\n';
    }
    return 0;
}
