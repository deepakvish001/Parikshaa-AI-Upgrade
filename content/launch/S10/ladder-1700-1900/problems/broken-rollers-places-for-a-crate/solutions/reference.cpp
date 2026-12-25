#include <bits/stdc++.h>
using namespace std;

vector<int> countPlaces(int n, const vector<int>& breaks, const vector<pair<int, int>>& asks) {
    vector<int> parent(n + 2, 0), length(n + 2, 0), howMany(n + 1, 0), total(n + 1, 0);
    int runs = 0, rollers = 0;
    auto find_root = [&](int v) {
        while (parent[v] != v) v = parent[v] = parent[parent[v]];
        return v;
    };
    auto note = [&](int len, int sign) {
        runs += sign;
        rollers += sign * len;
        for (int i = len; i <= n; i += i & -i) howMany[i] += sign, total[i] += sign * len;
    };
    auto join = [&](int v) {
        parent[v] = v;
        length[v] = 1;
        for (int side : {v - 1, v + 1}) {
            if (side < 1 || side > n || !parent[side]) continue;
            int other = find_root(side);
            note(length[other], -1);
            parent[other] = v;
            length[v] += length[other];
        }
        note(length[v], 1);
    };
    vector<char> broken(n + 1, 0);
    for (int b : breaks) broken[b] = 1;
    for (int v = 1; v <= n; v++)
        if (!broken[v]) join(v);
    int q = asks.size(), now = breaks.size();
    vector<int> order(q), answers(q);
    for (int i = 0; i < q; i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int x, int y) { return asks[x].first > asks[y].first; });
    for (int i : order) {
        auto [t, need] = asks[i];
        while (now > t) {
            join(breaks[--now]);  // viz: repair
        }
        int shortRuns = 0, shortTotal = 0;
        for (int j = need - 1; j > 0; j -= j & -j) shortRuns += howMany[j], shortTotal += total[j];
        answers[i] = rollers - shortTotal - (need - 1) * (runs - shortRuns);  // viz: ask
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> breaks(m);
    for (int& b : breaks) cin >> b;
    vector<pair<int, int>> asks(q);
    for (auto& a : asks) cin >> a.first >> a.second;
    for (int x : countPlaces(n, breaks, asks)) cout << x << '\n';
    return 0;
}
