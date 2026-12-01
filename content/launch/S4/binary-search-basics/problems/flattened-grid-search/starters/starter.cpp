#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<vector<long long>> g(n, vector<long long>(m));   // g[shelf][slot]
    for (auto &row : g)
        for (auto &v : row) cin >> v;
    string out;
    while (q--) {
        long long x;
        cin >> x;
        out += "0";   // TODO: "shelf slot" (1-based) of x, or -1
        out += '\n';
    }
    cout << out;
    return 0;
}
