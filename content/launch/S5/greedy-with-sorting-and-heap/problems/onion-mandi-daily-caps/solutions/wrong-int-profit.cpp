#include <bits/stdc++.h>
using namespace std;

// Wrong: the right undo-ticket greedy, but the running profit is an int. Buying thousands of
// bags cheap and selling them dear earns far more than 2147483647, so the total wraps around.
long long bestProfit(const vector<long long>& price, const vector<long long>& cap) {
    priority_queue<pair<long long, long long>, vector<pair<long long, long long>>, greater<>> tickets;
    int profit = 0;
    for (size_t i = 0; i < price.size(); i++) {
        long long p = price[i], c = cap[i], sold = 0;
        while (sold < c && !tickets.empty() && tickets.top().first < p) {
            auto [q, k] = tickets.top();
            tickets.pop();
            long long x = min(k, c - sold);
            profit += (p - q) * x;
            sold += x;
            if (k > x) tickets.push({q, k - x});
        }
        if (sold > 0) {
            tickets.push({p, sold});
        }
        tickets.push({p, c});
    }
    return profit;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> price(n), cap(n);
        for (auto& x : price) cin >> x;
        for (auto& x : cap) cin >> x;
        out += to_string(bestProfit(price, cap));
        out += '\n';
    }
    cout << out;
    return 0;
}
