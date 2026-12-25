#include <bits/stdc++.h>
using namespace std;

// labels[i] holds the labels of record i. Fill top with (label, size) and return the total.
long long heaviestLabels(int n, int k, const vector<long long>& ids, const vector<long long>& sizes,
                         const vector<vector<string>>& labels, vector<pair<string, long long>>& top) {
    unordered_map<long long, int> latest;
    for (int i = 0; i < n; i++) latest[ids[i]] = i;  // viz: save
    long long total = 0;
    map<string, pair<long long, int>> group;
    for (const auto& entry : latest) {
        int i = entry.second;
        if (sizes[i] == 0) continue;
        total += sizes[i];
        for (const string& tag : labels[i]) {
            group[tag].first -= sizes[i];  // viz: add
            group[tag].second++;
        }
    }
    vector<pair<pair<long long, int>, string>> order;
    for (const auto& g : group) order.push_back({g.second, g.first});
    sort(order.begin(), order.end());
    for (int i = 0; i < (int)order.size() && i < k; i++) top.push_back({order[i].second, -order[i].first.first});
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> ids(n), sizes(n);
    vector<vector<string>> labels(n);
    for (int i = 0; i < n; i++) {
        string tags;
        cin >> ids[i] >> sizes[i] >> tags;
        if (tags == "-") continue;
        stringstream parts(tags);
        string tag;
        while (getline(parts, tag, ',')) labels[i].push_back(tag);
    }
    vector<pair<string, long long>> top;
    cout << heaviestLabels(n, k, ids, sizes, labels, top) << '\n';
    for (const auto& row : top) cout << row.first << ' ' << row.second << '\n';
    return 0;
}
