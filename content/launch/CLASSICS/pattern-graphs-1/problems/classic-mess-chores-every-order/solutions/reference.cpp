#include <bits/stdc++.h>
using namespace std;

void extendOrder(int n, int used, const vector<int>& before, vector<int>& order, vector<vector<int>>& orders) {
    if ((int)order.size() == n) {
        orders.push_back(order);
        return;
    }
    for (int i = 0; i < n; i++) {
        if (!(used >> i & 1) && (before[i] & used) == before[i]) {
            order.push_back(i + 1);  // viz: take
            extendOrder(n, used | 1 << i, before, order, orders);
            order.pop_back();
        }
    }
}

// rules holds {a, b}: a before b. Return the orders in dictionary order.
vector<vector<int>> allOrders(int n, const vector<pair<int, int>>& rules) {
    vector<int> before(n, 0);
    for (auto [a, b] : rules) before[b - 1] |= 1 << (a - 1);
    int done = 0;
    while (true) {
        int ready = 0;
        for (int i = 0; i < n; i++)
            if (!(done >> i & 1) && (before[i] & done) == before[i]) ready |= 1 << i;
        if (!ready) break;
        done |= ready;
    }
    vector<vector<int>> orders;
    vector<int> order;
    if (done == (1 << n) - 1) extendOrder(n, 0, before, order, orders);
    return orders;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> rules(m);
    for (auto& [a, b] : rules) cin >> a >> b;
    auto orders = allOrders(n, rules);
    if (orders.empty()) cout << "NONE\n";
    for (auto& order : orders) {
        for (int i = 0; i < n; i++) cout << order[i] << (i + 1 < n ? ' ' : '\n');
    }
    return 0;
}
