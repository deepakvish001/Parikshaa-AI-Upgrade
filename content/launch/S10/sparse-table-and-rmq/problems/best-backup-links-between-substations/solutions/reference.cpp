#include <bits/stdc++.h>
using namespace std;

// Return the largest total worth of exactly k different links.
long long bestLinks(const vector<int>& a, int d, int c, int k) {
    int n = a.size();
    vector<long long> tail(n);
    for (int j = 0; j < n; j++) tail[j] = a[j] - (long long)c * j;
    auto better = [&](int x, int y) { return tail[x] >= tail[y] ? x : y; };
    vector<vector<int>> table(1, vector<int>(n));
    iota(table[0].begin(), table[0].end(), 0);
    for (int half = 1; 2 * half <= n; half *= 2) {
        const vector<int>& prev = table.back();
        vector<int> row;
        for (int i = 0; i + half < (int)prev.size(); i++) row.push_back(better(prev[i], prev[i + half]));
        table.push_back(row);
    }
    priority_queue<tuple<long long, int, int, int, int>> heap;
    auto add = [&](int i, int lo, int hi) {
        int level = __lg(hi - lo + 1);
        int m = better(table[level][lo], table[level][hi - (1 << level) + 1]);
        heap.emplace(a[i] + (long long)c * i + tail[m], i, lo, hi, m);
    };
    for (int i = 0; i + 1 < n; i++) add(i, i + 1, std::min(n - 1, i + d));  // viz: start
    long long total = 0;
    while (k--) {
        auto [value, i, lo, hi, m] = heap.top();
        heap.pop();
        total += value;  // viz: take
        if (lo < m) add(i, lo, m - 1);
        if (m < hi) add(i, m + 1, hi);
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d, c, k;
    cin >> n >> d >> c >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << bestLinks(a, d, c, k) << '\n';
    return 0;
}
