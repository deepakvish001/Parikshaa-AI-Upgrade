#include <bits/stdc++.h>
using namespace std;

// A min-heap of (current price, stall). The top is always the cheapest laddoo on offer.
long long minCost(const vector<long long>& a, const vector<long long>& d, int k) {
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    for (int i = 0; i < (int)a.size(); i++) heap.push({a[i], i});
    long long total = 0;
    for (int step = 0; step < k; step++) {
        auto [price, i] = heap.top();
        heap.pop();
        total += price;  // viz: buy
        // Stall i now asks d[i] more for its next laddoo: put it back with the new price.
        heap.push({price + d[i], i});  // viz: raise
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> a(n), d(n);
    for (auto& x : a) cin >> x;
    for (auto& x : d) cin >> x;
    cout << minCost(a, d, k) << '\n';
    return 0;
}
