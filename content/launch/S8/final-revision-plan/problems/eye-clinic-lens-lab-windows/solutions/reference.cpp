#include <bits/stdc++.h>
using namespace std;

// orders holds {s, e}. Return how many of them can be made with m lenses a day.
int mostOrders(vector<pair<int, int>>& orders, int m) {
    sort(orders.begin(), orders.end());
    priority_queue<int, vector<int>, greater<int>> waiting;
    int made = 0, day = 0;
    size_t i = 0;
    while (i < orders.size() || !waiting.empty()) {
        if (waiting.empty()) day = orders[i].first;
        while (i < orders.size() && orders[i].first <= day) waiting.push(orders[i++].second);
        int slots = m;
        while (!waiting.empty() && slots > 0) {
            int last = waiting.top();
            waiting.pop();
            if (last >= day) {
                made++;  // viz: make
                slots--;
            }
        }
        day++;
    }
    return made;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> orders(n);
    for (auto& [s, e] : orders) cin >> s >> e;
    cout << mostOrders(orders, m) << '\n';
    return 0;
}
