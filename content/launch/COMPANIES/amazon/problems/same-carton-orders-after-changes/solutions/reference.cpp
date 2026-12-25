#include <bits/stdc++.h>
using namespace std;

// orders[i] holds the (item, qty) lines of one order. Return {cartons, biggest, firstOrder}.
array<int, 3> packingSummary(const vector<vector<pair<int, int>>>& orders) {
    map<vector<pair<int, int>>, pair<int, int>> group;
    for (int number = 1; number <= (int)orders.size(); number++) {
        vector<pair<int, int>> lines = orders[number - 1], key;
        sort(lines.begin(), lines.end());
        for (size_t i = 0, j = 0; i < lines.size(); i = j) {
            int total = 0;
            while (j < lines.size() && lines[j].first == lines[i].first) total += lines[j++].second;
            if (total > 0) key.push_back({lines[i].first, total});
        }
        if (key.empty()) continue;
        auto& g = group.try_emplace(key, 0, number).first->second;
        g.first++;  // viz: pack
    }
    int biggest = 0, start = 0;
    for (auto& entry : group) {
        auto [c, f] = entry.second;
        if (c > biggest || (c == biggest && f < start)) biggest = c, start = f;
    }
    return {(int)group.size(), biggest, start};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<vector<pair<int, int>>> orders(n);
    for (auto& order : orders) {
        int s;
        cin >> s;
        order.resize(s);
        for (auto& line : order) cin >> line.first >> line.second;
    }
    auto answer = packingSummary(orders);
    cout << answer[0] << ' ' << answer[1] << ' ' << answer[2] << '\n';
    return 0;
}
