#include <bits/stdc++.h>
using namespace std;

// Return true if g[i][j] == g[j][i] for every i and j, else false.
bool isSymmetric(const vector<vector<int>>& g) {
    int n = g.size();
    // TODO: your code here
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<vector<int>> g(n, vector<int>(n));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) cin >> g[i][j];
    cout << (isSymmetric(g) ? "YES" : "NO") << '\n';
    return 0;
}
