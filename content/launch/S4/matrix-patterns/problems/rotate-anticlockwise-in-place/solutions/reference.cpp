#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<vector<int>> a(n, vector<int>(n));
    for (auto& row : a)
        for (auto& x : row) cin >> x;
    // Step 1: transpose in place. Swap each pair above the diagonal (j > i) once.
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            swap(a[i][j], a[j][i]);  // viz: swap
    // Step 2: reverse every column = reverse the order of the rows (swap row top with row bot).
    int top = 0, bot = n - 1;
    while (top < bot) {
        swap(a[top], a[bot]);  // viz: rows
        top++;
        bot--;
    }
    string out;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (j) out += ' ';
            out += to_string(a[i][j]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
