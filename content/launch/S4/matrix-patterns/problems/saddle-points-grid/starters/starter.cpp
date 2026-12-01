#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (auto& row : g)
        for (auto& v : row) cin >> v;
    string out;
    // TODO: add "row column" (1-based) for every fair stall, in row-major order
    if (out.empty()) out = "NONE\n";
    cout << out;
    return 0;
}
