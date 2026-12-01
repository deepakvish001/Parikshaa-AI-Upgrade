#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> b(n - 2);   // the n - 2 seats on the chart
    for (int i = 0; i < n - 2; i++) cin >> b[i];
    // XOR every seat 1..n and every seat on the chart: each listed seat cancels itself,
    // so only the 2 lost seats are left, XORed together.
    int x = 0;
    for (int k = 1; k <= n; k++) x ^= k;
    for (int v : b) x ^= v;
    int both = x;   // viz: both
    // The lost seats are different, so both != 0. Its lowest set bit is 1 in one lost seat
    // and 0 in the other: split every seat by that bit and XOR only one group.
    int low = both & -both;   // viz: bit
    int g = 0;
    for (int k = 1; k <= n; k++) {
        if (k & low) {
            g ^= k;   // viz: seat
        }
    }
    for (int v : b) {
        if (v & low) {
            g ^= v;   // viz: chart
        }
    }
    int p = g, q = both ^ g;
    if (p > q) swap(p, q);
    cout << p << ' ' << q << '\n';   // viz: found
    return 0;
}
