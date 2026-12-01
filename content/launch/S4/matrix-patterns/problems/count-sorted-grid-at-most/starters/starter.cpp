#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<vector<int>> g(n, vector<int>(m));
    for (auto& row : g)
        for (auto& v : row) cin >> v;
    string out;
    while (q--) {
        int x;
        cin >> x;
        int c = 0;   // TODO: count the cells of g that are <= x
        out += to_string(c);
        out += '\n';
    }
    cout << out;
    return 0;
}
