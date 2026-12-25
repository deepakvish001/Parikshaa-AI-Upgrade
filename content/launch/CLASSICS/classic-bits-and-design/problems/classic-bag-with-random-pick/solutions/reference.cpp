#include <bits/stdc++.h>
using namespace std;

// Each op is {t, v}. Return the codes found by the picks.
vector<int> shelf(const vector<pair<int, int>>& ops) {
    vector<pair<int, int>> row;
    vector<vector<int>> places(100001);
    vector<int> out;
    for (auto [t, v] : ops) {
        if (t == 1) {
            row.push_back({v, (int)places[v].size()});
            places[v].push_back((int)row.size() - 1);  // viz: add
        } else if (t == 2) {
            if (places[v].empty()) continue;
            int hole = places[v].back();
            places[v].pop_back();
            auto last = row.back();
            row.pop_back();
            if (hole < (int)row.size()) {
                row[hole] = last;
                places[last.first][last.second] = hole;  // viz: sell
            }
        } else {
            out.push_back(row[v].first);  // viz: pick
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<pair<int, int>> ops(q);
    for (auto& op : ops) cin >> op.first >> op.second;
    for (int x : shelf(ops)) cout << x << '\n';
    return 0;
}
