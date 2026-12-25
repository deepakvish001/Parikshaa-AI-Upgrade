#include <bits/stdc++.h>
using namespace std;

struct Starts {
    vector<long long> low, add;
    vector<int> ways;

    Starts(int n) : low(4 * n, 0), add(4 * n, 0), ways(4 * n, 0) { build(1, 1, n); }
    void build(int node, int lo, int hi) {
        ways[node] = hi - lo + 1;
        if (lo == hi) return;
        int mid = (lo + hi) / 2;
        build(2 * node, lo, mid);
        build(2 * node + 1, mid + 1, hi);
    }
    void change(int node, int lo, int hi, int l, int r, long long v) {
        if (l <= lo && hi <= r) {
            add[node] += v;
            low[node] += v;
            return;
        }
        int mid = (lo + hi) / 2, a = 2 * node, b = a + 1;
        if (l <= mid) change(a, lo, mid, l, r, v);
        if (r > mid) change(b, mid + 1, hi, l, r, v);
        long long best = std::min(low[a], low[b]);
        ways[node] = (low[a] == best ? ways[a] : 0) + (low[b] == best ? ways[b] : 0);
        low[node] = best + add[node];
    }
};
// series has n numbers. Return how many stretches are complete lots.
long long countLots(int n, const vector<int>& series) {
    Starts tree(n);
    vector<int> value(n + 1, 0), tops, bottoms;
    for (int i = 1; i <= n; i++) value[i] = series[i - 1];
    map<int, int> lastAt;
    long long total = 0;
    for (int r = 1; r <= n; r++) {
        int v = value[r];
        tree.change(1, 1, n, std::max(1, lastAt[v]), r, -1);  // viz: seen
        lastAt[v] = r;
        while (!tops.empty() && value[tops.back()] <= v) {
            int j = tops.back();
            tops.pop_back();
            int left = tops.empty() ? 0 : tops.back();
            tree.change(1, 1, n, left + 1, j, v - value[j]);
        }
        tops.push_back(r);
        while (!bottoms.empty() && value[bottoms.back()] >= v) {
            int j = bottoms.back();
            bottoms.pop_back();
            int left = bottoms.empty() ? 0 : bottoms.back();
            tree.change(1, 1, n, left + 1, j, value[j] - v);
        }
        bottoms.push_back(r);
        total += tree.ways[1];  // viz: count
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> series(n);
    for (int& x : series) cin >> x;
    cout << countLots(n, series) << '\n';
    return 0;
}
