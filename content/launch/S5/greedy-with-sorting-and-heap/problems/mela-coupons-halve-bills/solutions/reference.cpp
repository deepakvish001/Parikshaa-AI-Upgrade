#include <bits/stdc++.h>
using namespace std;

// Each coupon halves one bill (rounding down), and coupons may stack on the same bill.
// Greedy: the next coupon always goes on the biggest bill right now, because it saves the most.
long long leastTotal(const vector<long long>& prices, int k) {
    priority_queue<long long> heap(prices.begin(), prices.end());  // a max-heap
    for (int used = 0; used < k; used++) {
        long long big = heap.top();  // viz: pick
        if (big == 0) break;
        heap.pop();
        long long half = big / 2;
        heap.push(half);  // viz: halve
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
