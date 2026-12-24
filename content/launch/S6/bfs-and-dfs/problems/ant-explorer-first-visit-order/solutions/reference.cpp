#include <bits/stdc++.h>
using namespace std;

// Return the chambers in the order the ant first enters them.
vector<int> visitOrder(int n, const vector<int>& u, const vector<int>& v) {
    vector<vector<int>> tunnel(n + 1);
    for (size_t i = 0; i < u.size(); i++) {
        tunnel[u[i]].push_back(v[i]);
        tunnel[v[i]].push_back(u[i]);
    }
    for (auto& row : tunnel) sort(row.begin(), row.end());
    vector<int> seen(n + 1, 0), path{1}, diary{1};
    vector<size_t> read(n + 1, 0);
    seen[1] = 1;
    while (!path.empty()) {
        int x = path.back();
        if (read[x] == tunnel[x].size()) {
            path.pop_back();
            continue;
        }
        int y = tunnel[x][read[x]++];
        if (!seen[y]) {
            seen[y] = 1;
            diary.push_back(y);  // viz: enter
            path.push_back(y);
        }
    }
    return diary;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> u(m), v(m);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i];
    vector<int> diary = visitOrder(n, u, v);
    for (size_t i = 0; i < diary.size(); i++) cout << diary[i] << (i + 1 < diary.size() ? ' ' : '\n');
    return 0;
}
