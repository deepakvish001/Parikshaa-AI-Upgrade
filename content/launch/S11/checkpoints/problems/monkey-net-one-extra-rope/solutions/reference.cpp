#include <bits/stdc++.h>
using namespace std;

// edges holds the ropes. Return the answers for knots 1..n.
vector<int> extraRope(int n, const vector<pair<int, int>>& edges) {
    vector<vector<int>> near(n + 1);
    for (auto [a, b] : edges) {
        near[a].push_back(b);
        near[b].push_back(a);
    }
    vector<int> parent(n + 1, 0), order{1};
    for (size_t i = 0; i < order.size(); i++) {
        int v = order[i];
        for (int w : near[v])
            if (w != parent[v]) {
                parent[w] = v;
                order.push_back(w);
            }
    }
    vector<int> value(n + 1, 0), want(n + 1, 0);
    for (int i = n - 1; i > 0; i--) {
        int v = order[i];
        value[parent[v]] ^= value[v] + 1;  // viz: up
    }
    for (int i = 1; i < n; i++) {
        int v = order[i], p = parent[v];
        if (want[p] < 0) want[v] = -1;
        else want[v] = (want[p] ^ value[p] ^ (value[v] + 1)) - 1;  // viz: down
    }
    vector<int> answer;
    for (int v = 1; v <= n; v++) {
        int length = want[v] >= 0 ? value[v] ^ want[v] : 0;
        answer.push_back(length > 0 ? length : -1);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<int, int>> edges(n - 1);
    for (auto& [a, b] : edges) cin >> a >> b;
    for (int x : extraRope(n, edges)) cout << x << ' ';
    cout << '\n';
    return 0;
}
