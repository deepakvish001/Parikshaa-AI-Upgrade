#include <bits/stdc++.h>
using namespace std;

// Tempting: sort A and B and walk 2 pointers to find a - b = d. The search is right, but it
// prints the positions in the SORTED arrays, not the positions in the input.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> a(n), b(m);
    for (auto &x : a) cin >> x;
    for (auto &x : b) cin >> x;
    long long diff = accumulate(a.begin(), a.end(), 0LL) - accumulate(b.begin(), b.end(), 0LL);
    if (diff % 2 != 0) { cout << -1 << '\n'; return 0; }
    long long d = diff / 2;
    sort(a.begin(), a.end());
    sort(b.begin(), b.end());
    int i = 0, j = 0;
    while (i < n && j < m) {
        long long gap = a[i] - b[j];
        if (gap == d) { cout << i + 1 << ' ' << j + 1 << '\n'; return 0; }
        if (gap < d) i++; else j++;
    }
    cout << -1 << '\n';
    return 0;
}
