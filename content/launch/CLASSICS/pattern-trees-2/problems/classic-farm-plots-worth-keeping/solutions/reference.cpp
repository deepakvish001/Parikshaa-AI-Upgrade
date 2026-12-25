#include <bits/stdc++.h>
using namespace std;

// value[i] and parent[i] belong to plot i (parent[1] is 0). Return the plots that stay, in increasing order.
vector<int> worthPlots(int n, long long limit, const vector<int>& value, const vector<int>& parent) {
    vector<long long> total(n + 1, 0);
    total[1] = value[1];
    vector<bool> leads(n + 1, false);
    for (int plot = 2; plot <= n; plot++) {
        total[plot] = total[parent[plot]] + value[plot];
        leads[parent[plot]] = true;
    }
    vector<long long> best(n + 1, 0);
    for (int plot = 1; plot <= n; plot++) best[plot] = leads[plot] ? LLONG_MIN : total[plot];
    for (int plot = n; plot > 1; plot--) {
        best[parent[plot]] = max(best[parent[plot]], best[plot]);  // viz: up
    }
    vector<int> kept;
    for (int plot = 1; plot <= n; plot++)
        if (best[plot] >= limit) kept.push_back(plot);
    return kept;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long limit;
    cin >> n >> limit;
    vector<int> value(n + 1, 0), parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> value[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    vector<int> kept = worthPlots(n, limit, value, parent);
    cout << kept.size() << '\n';
    for (size_t i = 0; i < kept.size(); i++) cout << kept[i] << (i + 1 < kept.size() ? ' ' : '\n');
    return 0;
}
