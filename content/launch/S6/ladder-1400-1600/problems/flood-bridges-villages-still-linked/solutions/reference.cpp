#include <bits/stdc++.h>
using namespace std;

// parent[i], height[i] are for places 2..n. Return one count for each level.
vector<int> linkedVillages(int n, const vector<int>& parent, const vector<int>& height, const vector<int>& levels) {
    vector<int> low(n + 1, INT_MAX);
    for (int i = 2; i <= n; i++) low[i] = min(low[parent[i]], height[i]);
    vector<int> values;
    for (int i = 2; i <= n; i++) values.push_back(low[i]);
    sort(values.begin(), values.end());
    vector<int> counts;
    for (int w : levels) {
        int cut = upper_bound(values.begin(), values.end(), w) - values.begin();
        counts.push_back(1 + (int)values.size() - cut);  // viz: ask
    }
    return counts;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0), height(n + 1, 0), levels(q);
    for (int i = 2; i <= n; i++) cin >> parent[i] >> height[i];
    for (int& w : levels) cin >> w;
    for (int count : linkedVillages(n, parent, height, levels)) cout << count << ' ';
    cout << '\n';
    return 0;
}
