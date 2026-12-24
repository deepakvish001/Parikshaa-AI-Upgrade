#include <bits/stdc++.h>
using namespace std;

// The ferry u[i] -> v[i] is cancelled. Return {D, islands at D, islands not reached}.
array<int, 3> farthestIslands(int n, const vector<int>& u, const vector<int>& v, int s) {
    vector<vector<int>> off(n + 1);
    for (size_t i = 0; i < u.size(); i++) off[u[i]].push_back(v[i]);
    vector<int> rides(n + 1, -1), mark(n + 1, 0), waiting, order{s};
    rides[s] = 0;
    for (int c = 1; c <= n; c++)
        if (c != s) waiting.push_back(c);
    for (size_t head = 0; head < order.size(); head++) {
        int x = order[head];
        for (int y : off[x]) mark[y] = x;
        vector<int> left;
        for (int y : waiting) {
            if (mark[y] == x) {
                left.push_back(y);
            } else {
                rides[y] = rides[x] + 1;
                order.push_back(y);
            }
        }
        waiting.swap(left);  // viz: visit
    }
    int top = rides[order.back()], atTop = 0;
    for (int x : order)
        if (rides[x] == top) atTop++;
    return {top, atTop, n - (int)order.size()};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, s;
    cin >> n >> m >> s;
    vector<int> u(m), v(m);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i];
    auto answer = farthestIslands(n, u, v, s);
    cout << answer[0] << ' ' << answer[1] << ' ' << answer[2] << '\n';
    return 0;
}
