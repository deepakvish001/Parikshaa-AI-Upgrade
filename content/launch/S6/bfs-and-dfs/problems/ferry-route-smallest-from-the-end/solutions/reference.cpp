#include <bits/stdc++.h>
using namespace std;

// Return the chosen route from 1 to n, or an empty vector.
vector<int> bookRoute(int n, const vector<int>& u, const vector<int>& v) {
    vector<vector<int>> ferry(n + 1);
    for (size_t i = 0; i < u.size(); i++) {
        ferry[u[i]].push_back(v[i]);
        ferry[v[i]].push_back(u[i]);
    }
    vector<int> rides(n + 1, -1), order{1};
    rides[1] = 0;
    for (size_t head = 0; head < order.size(); head++) {
        int x = order[head];
        for (int y : ferry[x])
            if (rides[y] < 0) {
                rides[y] = rides[x] + 1;
                order.push_back(y);  // viz: found
            }
    }
    if (rides[n] < 0) return {};
    vector<int> route{n};
    while (route.back() != 1) {
        int x = route.back(), back = n + 1;
        for (int y : ferry[x])
            if (rides[y] == rides[x] - 1 && y < back) back = y;
        route.push_back(back);  // viz: step
    }
    reverse(route.begin(), route.end());
    return route;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> u(m), v(m);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i];
    vector<int> route = bookRoute(n, u, v);
    if (route.empty()) {
        cout << -1 << '\n';
    } else {
        cout << route.size() - 1 << '\n';
        for (size_t i = 0; i < route.size(); i++) cout << route[i] << (i + 1 < route.size() ? ' ' : '\n');
    }
    return 0;
}
