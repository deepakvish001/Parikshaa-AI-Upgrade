#include <bits/stdc++.h>
using namespace std;

struct Counter {
    vector<pair<long long, long long>> points;
    vector<long long> ys;
    vector<int> tree;
    long long total = 0;
    void add(int i, int by) {
        for (; i < (int)tree.size(); i += i & -i) tree[i] += by;
    }
    void solve(int low, int high) {
        if (high - low < 2) return;
        int mid = (low + high) / 2;
        solve(low, mid);
        solve(mid, high);
        vector<pair<long long, int>> left, right;
        for (int i = low; i < high; i++) {
            int rank = lower_bound(ys.begin(), ys.end(), points[i].second) - ys.begin() + 1;
            (i < mid ? left : right).push_back({points[i].first, rank});
        }
        sort(left.begin(), left.end());
        sort(right.begin(), right.end());
        size_t at = 0;
        for (auto& [x, rank] : right) {
            while (at < left.size() && left[at].first <= x) add(left[at++].second, 1);
            for (int i = rank; i > 0; i -= i & -i) total += tree[i];  // viz: right
        }
        while (at > 0) add(left[--at].second, -1);
    }
};
// gold[i], silver[i], copper[i] are the grams of day i. Return the number of good stretches.
long long goodStretches(int n, const vector<int>& gold, const vector<int>& silver, const vector<int>& copper) {
    Counter counter;
    long long p = 0, q = 0;
    counter.points.push_back({0, 0});
    for (int i = 0; i < n; i++) {
        p += gold[i] - silver[i];
        q += silver[i] - copper[i];
        counter.points.push_back({p, q});
    }
    for (auto& point : counter.points) counter.ys.push_back(point.second);
    sort(counter.ys.begin(), counter.ys.end());
    counter.tree.assign(n + 2, 0);
    counter.solve(0, n + 1);
    return counter.total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> gold(n), silver(n), copper(n);
    for (int i = 0; i < n; i++) cin >> gold[i] >> silver[i] >> copper[i];
    cout << goodStretches(n, gold, silver, copper) << '\n';
    return 0;
}
