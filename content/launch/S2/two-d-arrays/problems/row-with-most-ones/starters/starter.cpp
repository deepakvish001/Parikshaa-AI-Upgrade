#include <bits/stdc++.h>
using namespace std;

// Every row of g is some 0s followed by some 1s. Return the row number (counting from 1)
// with the most 1s; on a tie the first such row; -1 if the grid has no 1 at all.
int rowWithMostOnes(const vector<vector<int>>& g) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, m;
        cin >> n >> m;
        vector<vector<int>> g(n, vector<int>(m));
        for (int i = 0; i < n; i++)
            for (int c = 0; c < m; c++) cin >> g[i][c];
        out += to_string(rowWithMostOnes(g));
        out += '\n';
    }
    cout << out;
    return 0;
}
