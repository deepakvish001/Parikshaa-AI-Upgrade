#include <bits/stdc++.h>
using namespace std;

// readings[0] belongs to house 1. Return {first house, out-of-order pairs}.
pair<int, long long> calmestBlock(int n, int k, const vector<int>& readings) {
    vector<int> values = readings;
    sort(values.begin(), values.end());
    values.erase(unique(values.begin(), values.end()), values.end());
    int size = values.size();
    vector<int> rank(n), tree(size + 1, 0);
    for (int i = 0; i < n; i++) rank[i] = lower_bound(values.begin(), values.end(), readings[i]) - values.begin() + 1;
    auto add = [&](int at, int value) {
        for (; at <= size; at += at & -at) tree[at] += value;
    };
    auto upto = [&](int at) {
        int s = 0;
        for (; at > 0; at -= at & -at) s += tree[at];
        return s;
    };
    int pairs = 0;
    long long best = -1;
    int start = 1;
    for (int i = 0; i < n; i++) {
        int inside = min(i, k - 1);
        if (i >= k) {
            int old = rank[i - k];
            add(old, -1);
            pairs -= upto(old - 1);
        }
        pairs += inside - upto(rank[i]);
        add(rank[i], 1);  // viz: slide
        if (i >= k - 1 && (best < 0 || pairs < best)) {
            best = pairs;
            start = i - k + 2;
        }
    }
    return {start, best};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> readings(n);
    for (int& x : readings) cin >> x;
    auto [start, pairs] = calmestBlock(n, k, readings);
    cout << start << ' ' << pairs << '\n';
    return 0;
}
