#include <bits/stdc++.h>
using namespace std;

// Return the fewest rides from island 1 to island t, or -1.
int fewestRides(int n, const vector<int>& u, const vector<int>& v, int t) {
    vector<vector<int>> ferry(n + 1);
    for (size_t i = 0; i < u.size(); i++) {
        ferry[u[i]].push_back(v[i]);
        ferry[v[i]].push_back(u[i]);
    }
    vector<int> rides(n + 1, -1), order{1};
    rides[1] = 0;
    for (size_t head = 0; head < order.size(); head++) {
        int x = order[head];
        for (int y : ferry[x])  // viz: visit
            if (rides[y] < 0) {
                rides[y] = rides[x] + 1;
                order.push_back(y);
            }
    }
    return rides[t];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, t;
    cin >> n >> m >> t;
    vector<int> u(m), v(m);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i];
    cout << fewestRides(n, u, v, t) << '\n';
    return 0;
}
