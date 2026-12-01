#include <bits/stdc++.h>
using namespace std;

// Wrong: sorts the orders as (l, r) pairs, so among orders with the same start the shorter one is handled
// first. The rule is the register order, and which order gets the last free oven changes everything after it.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, k;
        cin >> n >> k;
        vector<pair<int, int>> orders(n);
        for (auto& o : orders) cin >> o.first >> o.second;
        sort(orders.begin(), orders.end());
        priority_queue<int, vector<int>, greater<int>> busy;
        int away = 0;
        for (auto& o : orders) {
            while (!busy.empty() && busy.top() <= o.first) busy.pop();
            if ((int)busy.size() < k) busy.push(o.second);
            else away++;
        }
        cout << away << "\n";
    }
    return 0;
}
