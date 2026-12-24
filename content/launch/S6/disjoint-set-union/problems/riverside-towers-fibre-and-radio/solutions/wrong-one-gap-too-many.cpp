#include <bits/stdc++.h>
using namespace std;

int root(vector<int>& parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

// orders[i] is {t, a, b}. Return {pieces laid, networks} after each order.
vector<pair<int, int>> towerOrders(int n, const vector<array<int, 3>>& orders) {
    vector<int> parent(n + 1), after(n + 1);
    iota(parent.begin(), parent.end(), 0);
    iota(after.begin(), after.end(), 0);
    int networks = n;
    vector<pair<int, int>> answers;
    auto link = [&](int a, int b) {
        int ra = root(parent, a), rb = root(parent, b);
        if (ra == rb) return;
        parent[ra] = rb;
        networks--;
    };
    for (auto [t, a, b] : orders) {
        int laid = 0;
        if (t == 1) {
            for (int gap = root(after, a); gap <= b && gap < n; gap = root(after, gap + 1)) {
                laid++;
                link(gap, gap + 1);
                after[gap] = gap + 1;
            }
        } else {
            link(a, b);
        }
        answers.push_back({laid, networks});  // viz: order
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 3>> orders(q);
    for (auto& e : orders) cin >> e[0] >> e[1] >> e[2];
    for (auto [laid, networks] : towerOrders(n, orders)) cout << laid << ' ' << networks << '\n';
    return 0;
}
