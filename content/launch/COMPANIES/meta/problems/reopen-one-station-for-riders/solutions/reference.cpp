#include <bits/stdc++.h>
using namespace std;

// w and isOpen are 1-indexed. Return {station, value}.
pair<int, long long> reopenStation(int n, const vector<long long>& w, const vector<int>& isOpen, const vector<pair<int, int>>& links) {
    vector<vector<int>> near(n + 1);
    for (auto& e : links) {
        near[e.first].push_back(e.second);
        near[e.second].push_back(e.first);
    }
    vector<int> zone(n + 1, 0);
    vector<long long> value(1, 0);
    long long best = 0;
    for (int s = 1; s <= n; s++) {
        if (!isOpen[s] || zone[s]) continue;
        int number = value.size();
        zone[s] = number;
        vector<int> todo = {s};
        long long total = 0;
        while (!todo.empty()) {
            int a = todo.back();
            todo.pop_back();
            total += w[a];  // viz: visit
            for (int b : near[a])
                if (isOpen[b] && !zone[b]) {
                    zone[b] = number;
                    todo.push_back(b);
                }
        }
        value.push_back(total);
        if (total > best) best = total;
    }
    int station = 0;
    vector<int> used(value.size(), 0);
    for (int c = 1; c <= n; c++) {
        if (isOpen[c]) continue;
        long long total = w[c];
        for (int b : near[c]) {
            int z = zone[b];
            if (z && used[z] != c) {
                used[z] = c;
                total += value[z];
            }
        }
        if (total > best) {  // viz: try
            best = total;
            station = c;
        }
    }
    return {station, best};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> w(n + 1, 0);
    vector<int> isOpen(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> w[i];
    for (int i = 1; i <= n; i++) cin >> isOpen[i];
    vector<pair<int, int>> links(m);
    for (auto& e : links) cin >> e.first >> e.second;
    auto [station, value] = reopenStation(n, w, isOpen, links);
    cout << station << ' ' << value << '\n';
    return 0;
}
