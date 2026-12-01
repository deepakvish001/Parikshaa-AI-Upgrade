#include <bits/stdc++.h>
using namespace std;

// Wrong: the right greedy, but a coupon makes the bill (x + 1) / 2, rounding UP.
// The coupon rounds down: a bill of 7 becomes 3, not 4.
long long leastTotal(const vector<long long>& prices, int k) {
    priority_queue<long long> heap(prices.begin(), prices.end());
    for (int used = 0; used < k; used++) {
        long long big = heap.top();
        if (big <= 1) break;
        heap.pop();
        heap.push((big + 1) / 2);
    }
    long long total = 0;
    while (!heap.empty()) {
        total += heap.top();
        heap.pop();
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, k;
        cin >> n >> k;
        vector<long long> prices(n);
        for (auto& x : prices) cin >> x;
        cout << leastTotal(prices, k) << '\n';
    }
    return 0;
}
