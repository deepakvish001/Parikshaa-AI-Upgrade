#include <bits/stdc++.h>
using namespace std;

long long risingStretches(long long start, long long floor, const vector<int>& delta) {
    int n = delta.size();
    long long gap = start - floor;
    vector<long long> pre(n + 1, 0);
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + delta[i];
    vector<long long> values = pre;
    sort(values.begin(), values.end());
    values.erase(unique(values.begin(), values.end()), values.end());
    vector<vector<pair<int, int>>> asks(n + 1);
    vector<long long> lowValues;
    vector<int> lowAt;
    long long total = 0;
    for (int r = 1; r <= n; r++) {
        while (!lowValues.empty() && lowValues.back() >= pre[r - 1]) lowValues.pop_back(), lowAt.pop_back();
        lowValues.push_back(pre[r - 1]);
        lowAt.push_back(r - 1);
        int k = lower_bound(lowValues.begin(), lowValues.end(), pre[r] - gap) - lowValues.begin();
        int last = k ? lowAt[k - 1] + 1 : 0;  // viz: end
        total += last;
        int key = lower_bound(values.begin(), values.end(), pre[r]) - values.begin();
        asks[r].push_back({key, 1});
        if (last) asks[last].push_back({key, -1});
    }
    int m = values.size();
    vector<int> tree(m + 1);
    for (int t = 1; t <= n; t++) {
        for (int i = lower_bound(values.begin(), values.end(), pre[t - 1]) - values.begin() + 1; i <= m; i += i & -i) tree[i]++;
        for (auto [key, sign] : asks[t])
            for (int i = key; i; i &= i - 1) total += sign * tree[i];
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long start, bottom;
    cin >> n >> start >> bottom;
    vector<int> delta(n);
    for (int& d : delta) cin >> d;
    cout << risingStretches(start, bottom, delta) << '\n';
    return 0;
}
