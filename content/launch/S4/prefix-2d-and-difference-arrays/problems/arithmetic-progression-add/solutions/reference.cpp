#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    // e is the difference of the difference. A round l..r adds 1, 2, ..., length to seats l..r:
    // +1 at l starts the growth, -(length + 1) at r + 1 stops it and takes the sweets back,
    // +length at r + 2 undoes the extra step down. Seats n + 1 and n + 2 only hold clean-up.
    vector<long long> e(n + 3, 0);
    for (int k = 0; k < m; k++) {
        int l, r;
        cin >> l >> r;
        long long length = r - l + 1;
        e[l] += 1;
        e[r + 1] -= length + 1;
        e[r + 2] += length;   // viz: op
    }
    // slope[j] = e[1] + ... + e[j]: how much seat j gets more than seat j - 1
    // a[j] = slope[1] + ... + slope[j]: the laddoos of seat j
    vector<long long> slope(n + 1, 0), a(n + 1, 0);
    for (int j = 1; j <= n; j++) {
        slope[j] = slope[j - 1] + e[j];
        a[j] = a[j - 1] + slope[j];   // viz: seat
    }
    string out;
    for (int j = 1; j <= n; j++) {
        out += to_string(a[j]);
        out += (j < n ? ' ' : '\n');
    }
    cout << out;
    return 0;
}
