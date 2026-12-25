#include <bits/stdc++.h>
using namespace std;

// Return the chambers the ant cannot reach from s, in increasing order.
vector<int> unreachedChambers(int n, const vector<int>& u, const vector<int>& v, int s) {
    vector<vector<int>> tunnel(n + 1);
    for (size_t i = 0; i < u.size(); i++) {
        tunnel[u[i]].push_back(v[i]);
        tunnel[v[i]].push_back(u[i]);
    }
    vector<int> seen(n + 1, 0), todo{s}, rest;
    seen[s] = 1;
    while (!todo.empty()) {
        int x = todo.back();  // viz: visit
        todo.pop_back();
        for (int y : tunnel[x])
            if (!seen[y]) {
                seen[y] = 1;
                todo.push_back(y);
            }
    }
    for (int c = 1; c <= n; c++)
        if (!seen[c]) rest.push_back(c);
    return rest;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, s;
    cin >> n >> m >> s;
    vector<int> u(m), v(m);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i];
    vector<int> rest = unreachedChambers(n, u, v, s);
    cout << rest.size() << '\n';
    for (size_t i = 0; i < rest.size(); i++) cout << rest[i] << (i + 1 < rest.size() ? ' ' : '\n');
    return 0;
}
