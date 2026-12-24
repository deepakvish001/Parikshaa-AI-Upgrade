#include <bits/stdc++.h>
using namespace std;

// Return how many islands need exactly k rides from island s.
int islandsAtRides(int n, const vector<int>& u, const vector<int>& v, int s, int k) {
    vector<vector<int>> ferry(n + 1);
    for (size_t i = 0; i < u.size(); i++) {
        ferry[u[i]].push_back(v[i]);
        ferry[v[i]].push_back(u[i]);
    }
    vector<int> rides(n + 1, -1), order{s};
    rides[s] = 0;
    for (size_t head = 0; head < order.size(); head++) {
        int x = order[head];
        for (int y : ferry[x])  // viz: visit
            if (rides[y] < 0) {
                rides[y] = rides[x] + 1;
                order.push_back(y);
            }
    }
    int total = 0;
    for (int x : order)
        if (rides[x] == k) total++;
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, s, k;
    cin >> n >> m >> s >> k;
    vector<int> u(m), v(m);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i];
    cout << islandsAtRides(n, u, v, s, k) << '\n';
    return 0;
}
