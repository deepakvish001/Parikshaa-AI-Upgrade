#include <bits/stdc++.h>
using namespace std;

long long earliestFinish(const vector<int>& t, const vector<pair<int, int>>& blocks) {
    int n = t.size(), gaps = blocks.size() + 1;
    vector<long long> starts = {0}, ends;
    for (auto [s, e] : blocks) {
        ends.push_back(s);
        starts.push_back(e);
    }
    ends.push_back(1000000000000000000LL);
    vector<vector<int>> jump(n, vector<int>(gaps + 1, gaps - 1));
    for (int i = 0; i < n; i++)
        for (int g = gaps - 1; g >= 0; g--) jump[i][g] = ends[g] - starts[g] >= t[i] ? g : jump[i][g + 1];
    vector<long long> best(1 << n, LLONG_MAX);
    best[0] = 0;
    for (int mask = 0; mask + 1 < (1 << n); mask++) {
        long long now = best[mask];  // viz: set
        int first = upper_bound(ends.begin(), ends.end(), now) - ends.begin();
        long long start = max(now, starts[first]), end = ends[first];
        for (int i = 0; i < n; i++) {
            if (mask >> i & 1) continue;
            long long done = start + t[i];
            if (done > end) done = starts[jump[i][first + 1]] + t[i];
            best[mask | 1 << i] = min(best[mask | 1 << i], done);
        }
    }
    return best.back();
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<int> t(n);
    for (int& x : t) cin >> x;
    vector<pair<int, int>> blocks(m);
    for (auto& b : blocks) cin >> b.first >> b.second;
    cout << earliestFinish(t, blocks) << '\n';
    return 0;
}
