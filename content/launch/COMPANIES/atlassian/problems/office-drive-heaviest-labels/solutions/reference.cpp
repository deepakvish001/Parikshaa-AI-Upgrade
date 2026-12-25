#include <bits/stdc++.h>
using namespace std;

// labels[i] is a path like "a/b/c". Fill top with (label, size) and return the total.
long long heaviestLabels(int n, int k, const vector<long long>& sizes, const vector<string>& labels,
                         vector<pair<string, long long>>& top) {
    long long total = 0;
    unordered_map<string, pair<long long, int>> group;
    for (int i = 0; i < n; i++) {
        total += sizes[i];
        for (size_t end = 0; end <= labels[i].size(); end++) {
            if (end < labels[i].size() && labels[i][end] != '/') continue;
            auto& g = group[labels[i].substr(0, end)];
            g.first += sizes[i];  // viz: add
            g.second++;
        }
    }
    vector<tuple<long long, int, string>> order;
    for (const auto& g : group) order.emplace_back(-g.second.first, g.second.second, g.first);
    sort(order.begin(), order.end());
    for (int i = 0; i < (int)order.size() && i < k; i++) top.push_back({get<2>(order[i]), -get<0>(order[i])});
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> sizes(n);
    vector<string> labels(n);
    for (int i = 0; i < n; i++) cin >> sizes[i] >> labels[i];
    vector<pair<string, long long>> top;
    cout << heaviestLabels(n, k, sizes, labels, top) << '\n';
    for (const auto& row : top) cout << row.first << ' ' << row.second << '\n';
    return 0;
}
