#include <bits/stdc++.h>
using namespace std;

// Fill order and return the number of rounds, or return -1.
int keeperRounds(int n, const vector<pair<int, int>>& rules, vector<int>& order) {
    vector<vector<int>> after(n + 1);
    vector<int> waiting(n + 1, 0);
    for (auto [u, v] : rules) {
        after[u].push_back(v);
        waiting[v]++;
    }
    priority_queue<int, vector<int>, greater<int>> ahead, behind;
    for (int g = 1; g <= n; g++)
        if (waiting[g] == 0) ahead.push(g);
    int rounds = 1;
    while (!ahead.empty() || !behind.empty()) {
        if (ahead.empty()) {
            swap(ahead, behind);
            rounds++;
        }
        int g = ahead.top();
        ahead.pop();
        order.push_back(g);  // viz: open
        for (int v : after[g])
            if (--waiting[v] == 0) {
                if (v > g) ahead.push(v);
                else behind.push(v);
            }
    }
    return (int)order.size() < n ? -1 : rounds;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> rules(m);
    for (auto& r : rules) cin >> r.first >> r.second;
    vector<int> order;
    int rounds = keeperRounds(n, rules, order);
    cout << rounds << '\n';
    if (rounds != -1) {
        for (int g : order) cout << g << ' ';
        cout << '\n';
    }
    return 0;
}
