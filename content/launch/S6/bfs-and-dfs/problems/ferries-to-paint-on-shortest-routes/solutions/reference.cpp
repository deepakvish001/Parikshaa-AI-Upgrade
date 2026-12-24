#include <bits/stdc++.h>
using namespace std;

static vector<int> countsFrom(const vector<vector<int>>& ferry, int start) {
    vector<int> rides(ferry.size(), -1), order{start};
    rides[start] = 0;
    for (size_t head = 0; head < order.size(); head++) {
        int x = order[head];
        for (int y : ferry[x])
            if (rides[y] < 0) {
                rides[y] = rides[x] + 1;
                order.push_back(y);
            }
    }
    return rides;
}

// Return the numbers of the ferries on some shortest route, in increasing order.
vector<int> ferriesToPaint(int n, const vector<int>& u, const vector<int>& v, int a, int b) {
    vector<vector<int>> ferry(n + 1);
    for (size_t i = 0; i < u.size(); i++) {
        ferry[u[i]].push_back(v[i]);
        ferry[v[i]].push_back(u[i]);
    }
    vector<int> fromA = countsFrom(ferry, a), toB = countsFrom(ferry, b), paint;
    int total = fromA[b];
    if (total < 0) return paint;
    for (size_t i = 0; i < u.size(); i++) {
        int x = u[i], y = v[i];  // viz: test
        if (fromA[x] < 0) continue;
        if (fromA[x] + 1 + toB[y] == total || fromA[y] + 1 + toB[x] == total) paint.push_back(i + 1);
    }
    return paint;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, a, b;
    cin >> n >> m >> a >> b;
    vector<int> u(m), v(m);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i];
    vector<int> paint = ferriesToPaint(n, u, v, a, b);
    cout << paint.size() << '\n';
    for (size_t i = 0; i < paint.size(); i++) cout << paint[i] << (i + 1 < paint.size() ? ' ' : '\n');
    return 0;
}
