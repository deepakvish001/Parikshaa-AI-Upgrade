#include <bits/stdc++.h>
using namespace std;

// Wrong (too slow): the right undo-ticket idea, but one bag at a time. Each day is split into
// cap[i] separate one-bag days. With caps up to 10^4 that is about 5 * 10^8 heap steps.
long long bestProfit(const vector<long long>& price, const vector<long long>& cap) {
    priority_queue<long long, vector<long long>, greater<long long>> tickets;
    long long profit = 0;
    for (size_t i = 0; i < price.size(); i++) {
        long long p = price[i];
        for (long long b = 0; b < cap[i]; b++) {
            if (!tickets.empty() && tickets.top() < p) {
                profit += p - tickets.top();
                tickets.pop();
                tickets.push(p);  // undo ticket for this bag
            }
            tickets.push(p);  // this bag could be bought here
        }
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
