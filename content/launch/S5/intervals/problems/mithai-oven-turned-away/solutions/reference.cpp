#include <bits/stdc++.h>
using namespace std;

// orders: (l, r) in register order; an order needs one oven during [l, r).
int turnedAway(vector<pair<int, int>> orders, int k) {
    // Handle orders by start time; stable_sort keeps the register order for equal starts.
    stable_sort(orders.begin(), orders.end(),
                [](const pair<int, int>& a, const pair<int, int>& b) { return a.first < b.first; });
    priority_queue<int, vector<int>, greater<int>> busy;  // end times of the busy ovens
    int away = 0;
    for (auto& o : orders) {
        int l = o.first, r = o.second;
        while (!busy.empty() && busy.top() <= l) busy.pop();  // finished at or before l: free again
        if ((int)busy.size() < k) {
            busy.push(r);  // viz: bake
        } else {
            away += 1;  // viz: away
        }
    }
    return away;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, k;
        cin >> n >> k;
        vector<pair<int, int>> orders(n);
        for (auto& o : orders) cin >> o.first >> o.second;
        out += to_string(turnedAway(orders, k)) + "\n";
    }
    cout << out;
    return 0;
}
