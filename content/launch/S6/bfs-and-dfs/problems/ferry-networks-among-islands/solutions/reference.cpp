#include <bits/stdc++.h>
using namespace std;

// ferry i joins u[i] and v[i]. Return the number of networks.
int countNetworks(int n, const vector<int>& u, const vector<int>& v) {
    vector<vector<int>> ferry(n + 1);
    for (size_t i = 0; i < u.size(); i++) {
        ferry[u[i]].push_back(v[i]);
        ferry[v[i]].push_back(u[i]);
    }
    vector<int> seen(n + 1, 0);
    int networks = 0;
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        seen[start] = ++networks;
        vector<int> todo{start};
        while (!todo.empty()) {
            int x = todo.back();  // viz: visit
            todo.pop_back();
            for (int y : ferry[x])
                if (!seen[y]) {
                    seen[y] = networks;
                    todo.push_back(y);
                }
        }
    }
    return networks;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> u(m), v(m);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i];
    cout << countNetworks(n, u, v) << '\n';
    return 0;
}
