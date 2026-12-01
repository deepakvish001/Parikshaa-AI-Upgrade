#include <bits/stdc++.h>
using namespace std;

// Day i: buy or sell at most cap[i] bags at price[i]. Start and end with no stock worth anything.
// A min-heap of tickets (price, bags). A ticket at price q means "a bag that could have been
// bought at q". Selling today at p against the cheapest ticket earns p - q per bag.
// Two kinds of tickets are pushed each day:
//   (p, cap)  - today's own bags, which a later day may buy here and sell later;
//   (p, sold) - undo tickets: a later, higher sale can take over today's sale, earning
//               the extra (later - p) per bag, as if today had never sold those bags.
long long bestProfit(const vector<long long>& price, const vector<long long>& cap) {
    priority_queue<pair<long long, long long>, vector<pair<long long, long long>>, greater<>> tickets;
    long long profit = 0;
    for (size_t i = 0; i < price.size(); i++) {
        long long p = price[i], c = cap[i], sold = 0;
        while (sold < c && !tickets.empty() && tickets.top().first < p) {
            auto [q, k] = tickets.top();
            tickets.pop();
            long long x = min(k, c - sold);
            profit += (p - q) * x;  // viz: sell
            sold += x;
            if (k > x) tickets.push({q, k - x});
        }
        if (sold > 0) {
            tickets.push({p, sold});  // viz: undo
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
