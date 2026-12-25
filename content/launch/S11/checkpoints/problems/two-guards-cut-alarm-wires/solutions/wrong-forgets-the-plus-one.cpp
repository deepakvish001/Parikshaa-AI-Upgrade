#include <bits/stdc++.h>
using namespace std;

int winningCuts(int n, const vector<int>& u, const vector<int>& v) {
    vector<vector<int>> near(n + 1);
    for (size_t i = 0; i < u.size(); i++) {
        near[u[i]].push_back(v[i]);
        near[v[i]].push_back(u[i]);
    }
    vector<int> parent(n + 1, 0), order{1};
    for (size_t i = 0; i < order.size(); i++) {
        int box = order[i];
        for (int other : near[box])
            if (other != parent[box]) {
                parent[other] = box;
                order.push_back(other);
            }
    }
    vector<int> value(n + 1, 0), need(n + 1, -1);
    for (int i = n - 1; i > 0; i--) value[parent[order[i]]] ^= value[order[i]] == 0 ? 1 : value[order[i]];
    need[1] = 0;
    int total = 0;
    for (int i = 1; i < n; i++) {
        int box = order[i], top = parent[box];
        if (need[top] < 0) continue;
        int rest = value[top] ^ (value[box] + 1);
        if (rest == need[top]) total++;  // viz: cut
        need[box] = (need[top] ^ rest) - 1;
    }
    return total;
}

int main() {
    int n;
    cin >> n;
    vector<int> u(n - 1), v(n - 1);
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i];
    cout << winningCuts(n, u, v) << endl;
    return 0;
}
