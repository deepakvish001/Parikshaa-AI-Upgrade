#include <bits/stdc++.h>
using namespace std;

// Wrong: checks that every row reads the same from the right (g[i][j] == g[i][n - 1 - j]).
// That is a left-right mirror, not "equal to its transpose".
bool isSymmetric(const vector<vector<int>>& g) {
    int n = g.size();
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            if (g[i][j] != g[i][n - 1 - j]) return false;
    return true;
}

int main() {
    int n;
    cin >> n;
    vector<vector<int>> g(n, vector<int>(n));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) cin >> g[i][j];
    cout << (isSymmetric(g) ? "YES" : "NO") << '\n';
    return 0;
}
