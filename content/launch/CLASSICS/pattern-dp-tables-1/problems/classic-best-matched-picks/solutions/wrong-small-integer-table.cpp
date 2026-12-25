#include <bits/stdc++.h>
using namespace std;

long long bestTotal(const vector<int>& a, const vector<int>& b) {
    int n = a.size(), m = b.size();
    vector<vector<long long>> table(n, vector<long long>(m, 0));
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            long long value = 1LL * a[i] * b[j];
            if (i && j && table[i - 1][j - 1] > 0) value += table[i - 1][j - 1];
            if (i && table[i - 1][j] > value) value = table[i - 1][j];
            if (j && table[i][j - 1] > value) value = table[i][j - 1];
            table[i][j] = value;  // viz: cell
        }
    }
    return (int)table[n - 1][m - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(n), b(m);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    cout << bestTotal(a, b) << '\n';
    return 0;
}
