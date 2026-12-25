#include <bits/stdc++.h>
using namespace std;

// Return the number of paired blocks with at least k tickets.
long long pairSumRows(const vector<long long>& a, int k) {
    int m = a.size() - 1;
    int size = 2 * m + 1;
    vector<long long> t(size, LLONG_MIN);
    for (int i = 0; i < m; i++) t[2 * i + 1] = a[i + 1] - a[i];
    vector<int> d(size, 0);
    int need = k - 1, center = 0, right = 0;
    long long total = 0;
    for (int c = 0; c < size; c++) {
        int r = c < right ? min(right - c, d[2 * center - c]) : 0;
        while (c - r - 1 >= 0 && c + r + 1 < size && t[c - r - 1] == t[c + r + 1]) r++;
        d[c] = r;
        if (c + r > right) { center = c; right = c + r; }
        if (c % 2 == 1 && r >= need) total += (r - need) / 2 + 1;  // viz: add
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << pairSumRows(a, k) << '\n';
    return 0;
}
