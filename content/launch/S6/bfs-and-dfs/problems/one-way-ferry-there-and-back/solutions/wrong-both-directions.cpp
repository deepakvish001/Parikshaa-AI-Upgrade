#include <bits/stdc++.h>
using namespace std;

static int fewestFrom(const vector<vector<int>>& ferry, int start, int goal) {
    vector<int> rides(ferry.size(), -1), order{start};
    rides[start] = 0;
    for (size_t head = 0; head < order.size(); head++) {
        int x = order[head];
        for (int y : ferry[x])  // viz: visit
            if (rides[y] < 0) {
                rides[y] = rides[x] + 1;
                order.push_back(y);
            }
    }
    return rides[goal];
}

// ferry i goes from u[i] to v[i]. Return the fewest rides there and back, or -1.
int roundTrip(int n, const vector<int>& u, const vector<int>& v, int t) {
    vector<vector<int>> ferry(n + 1);
    for (size_t i = 0; i < u.size(); i++) {
        ferry[u[i]].push_back(v[i]);
        ferry[v[i]].push_back(u[i]);
    }
    int go = fewestFrom(ferry, 1, t);
    int back = fewestFrom(ferry, t, 1);
    return go < 0 || back < 0 ? -1 : go + back;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, t;
    cin >> n >> m >> t;
    vector<int> u(m), v(m);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i];
    cout << roundTrip(n, u, v, t) << '\n';
    return 0;
}
