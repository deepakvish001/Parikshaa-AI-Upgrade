#include <bits/stdc++.h>
using namespace std;

// Each order is {1, l, r, x}, {2, p, c} or {3, l, r, d}. Return the answers in order.
vector<int> commonTicks(int n, const vector<int>& cycle, const vector<vector<int>>& orders) {
    // TODO: your code here
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, q;
    cin >> n >> k >> q;
    vector<int> cycle(n);
    for (int i = 0; i < n; i++) {
        if (i < k) cin >> cycle[i];
        else cycle[i] = cycle[i - k];
    }
    vector<vector<int>> orders(q);
    for (auto& e : orders) {
        int kind;
        cin >> kind;
        e.assign(kind == 2 ? 3 : 4, kind);
        for (size_t i = 1; i < e.size(); i++) cin >> e[i];
    }
    for (int a : commonTicks(n, cycle, orders)) cout << a << '\n';
    return 0;
}
