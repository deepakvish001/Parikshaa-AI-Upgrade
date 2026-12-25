#include <bits/stdc++.h>
using namespace std;

// d[i] is the XOR of shades i and i+1 (0-indexed). Return the n shades.
vector<int> restoreRow(int n, const vector<int>& d) {
    vector<int> row(n, 0);
    for (int i = 1; i < n; i++) row[i] = row[i - 1] ^ d[i - 1];  // viz: walk
    int first = 0;
    for (int bit = 0; bit < 30; bit++) {
        int ones = 0;
        for (int p : row) ones += (p >> bit) & 1;
        if (2 * ones > n) first |= 1 << bit;  // viz: bit
    }
    if (n > 1) first = d[0];
    for (int& p : row) p ^= first;
    return row;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> d(n - 1);
    for (int& x : d) cin >> x;
    vector<int> row = restoreRow(n, d);
    for (int i = 0; i < n; i++) cout << row[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
