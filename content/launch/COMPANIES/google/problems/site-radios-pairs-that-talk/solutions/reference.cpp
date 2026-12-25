#include <bits/stdc++.h>
using namespace std;

long long countPairs(int n, int d, const vector<int>& x, const vector<int>& r) {
    vector<int> order(n), pos(n), tree(n + 1, 0);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return x[a] < x[b]; });
    vector<pair<int, int>> ends;
    for (int k = 0; k < n; k++) {
        pos[k] = x[order[k]];
        if (r[order[k]] >= d) ends.push_back({pos[k] + r[order[k]], k});
    }
    sort(ends.begin(), ends.end());
    auto change = [&](int k, int v) {
        for (; k <= n; k += k & -k) tree[k] += v;
    };
    auto upto = [&](int k) {
        long long s = 0;
        for (; k; k &= k - 1) s += tree[k];
        return s;
    };
    long long total = 0;
    int added = 0;
    size_t gone = 0;
    for (int j : order) {
        int here = x[j];
        while (added < n && pos[added] <= here - d) {
            if (r[order[added]] >= d) change(added + 1, 1);  // viz: on
            added++;
        }
        while (gone < ends.size() && ends[gone].first < here) {
            change(ends[gone].second + 1, -1);  // viz: off
            gone++;
        }
        int first = lower_bound(pos.begin(), pos.end(), here - r[j]) - pos.begin();
        if (first < added) total += upto(added) - upto(first);  // viz: ask
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> x(n), r(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> r[i];
    cout << countPairs(n, d, x, r) << '\n';
    return 0;
}
