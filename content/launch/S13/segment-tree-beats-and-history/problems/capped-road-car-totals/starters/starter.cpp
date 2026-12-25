#include <bits/stdc++.h>
using namespace std;

// Each event is {1, t, l, r, x}, {2, t, l, r, v} or {3, t, l, r}. Return the answers in order.
vector<long long> carTotals(int n, const vector<int>& flow, const vector<vector<int>>& events) {
    // TODO: your code here
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, g, q;
    cin >> k >> g >> q;
    int n = k * g;
    vector<int> flow(n);
    for (int i = 0; i < n; i++) {
        if (i % g == 0) cin >> flow[i];
        else flow[i] = flow[i - 1];
    }
    vector<vector<int>> events(q);
    for (auto& e : events) {
        int kind;
        cin >> kind;
        e.assign(kind == 3 ? 4 : 5, kind);
        for (size_t i = 1; i < e.size(); i++) cin >> e[i];
    }
    for (long long a : carTotals(n, flow, events)) cout << a << '\n';
    return 0;
}
