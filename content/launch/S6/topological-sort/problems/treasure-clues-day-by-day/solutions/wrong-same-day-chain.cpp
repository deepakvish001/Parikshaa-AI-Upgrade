#include <bits/stdc++.h>
using namespace std;

// rules holds {u, v}: clue v needs clue u. Return the number of clues of each day.
vector<int> cluesPerDay(int n, const vector<pair<int, int>>& rules) {
    vector<vector<int>> after(n + 1);
    vector<int> waiting(n + 1, 0);
    for (auto [u, v] : rules) {
        after[u].push_back(v);
        waiting[v]++;
    }
    vector<int> batch, days;
    for (int c = 1; c <= n; c++)
        if (waiting[c] == 0) batch.push_back(c);
    while (!batch.empty()) {
        days.push_back(batch.size());  // viz: day
        vector<int> later;
        for (size_t i = 0; i < batch.size(); i++)
            for (int v : after[batch[i]])
                if (--waiting[v] == 0) batch.push_back(v);
        days.back() = batch.size();
        batch = later;
    }
    return days;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> rules(m);
    for (auto& r : rules) cin >> r.first >> r.second;
    vector<int> days = cluesPerDay(n, rules);
    cout << days.size() << '\n';
    for (int d : days) cout << d << ' ';
    cout << '\n';
    return 0;
}
