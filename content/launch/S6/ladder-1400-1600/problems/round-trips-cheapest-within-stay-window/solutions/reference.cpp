#include <bits/stdc++.h>
using namespace std;

vector<long long> cheapestTrips(int K, int lo, int hi, const vector<long long>& a, const vector<long long>& b) {
    int n = a.size();
    vector<vector<int>> table(1, vector<int>(n));
    for (int i = 0; i < n; i++) table[0][i] = i;
    for (int half = 1; 2 * half <= n; half *= 2) {
        vector<int> next(n - 2 * half + 1);
        const vector<int>& last = table.back();
        for (int i = 0; i < (int)next.size(); i++)
            next[i] = b[last[i]] <= b[last[i + half]] ? last[i] : last[i + half];
        table.push_back(next);
    }
    typedef tuple<long long, int, int, int, int> Trip;
    priority_queue<Trip, vector<Trip>, greater<Trip>> heap;
    auto offer = [&](int i, int left, int right) {
        if (left > right) return;
        int level = 31 - __builtin_clz(right - left + 1);
        int x = table[level][left], y = table[level][right - (1 << level) + 1];
        int j = b[x] <= b[y] ? x : y;
        heap.push({a[i] + b[j], i, j, left, right});
    };
    for (int i = 0; i < n; i++) offer(i, i + lo, min(n - 1, i + hi));
    vector<long long> prices;
    while (!heap.empty() && (int)prices.size() < K) {
        auto [price, i, j, left, right] = heap.top();
        heap.pop();
        prices.push_back(price);  // viz: take
        offer(i, left, j - 1);
        offer(i, j + 1, right);
    }
    if (prices.empty()) prices.push_back(-1);
    return prices;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, K, lo, hi;
    cin >> n >> K >> lo >> hi;
    vector<long long> a(n), b(n);
    for (auto& x : a) cin >> x;
    for (auto& x : b) cin >> x;
    vector<long long> prices = cheapestTrips(K, lo, hi, a, b);
    for (size_t i = 0; i < prices.size(); i++) cout << prices[i] << (i + 1 < prices.size() ? ' ' : '\n');
    return 0;
}
