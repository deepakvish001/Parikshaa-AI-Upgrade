#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> x(n);
    for (auto& v : x) cin >> v;
    // Split every score into core * 2^a * 3^b, where the core has no factor 2 or 3.
    // A booster only changes a and b, never the core.
    vector<int> two(n), three(n);
    long long core = 0;
    for (int i = 0; i < n; i++) {
        long long v = x[i];
        int a = 0, b = 0;
        while (v % 2 == 0) { v /= 2; a++; }
        while (v % 3 == 0) { v /= 3; b++; }
        two[i] = a;
        three[i] = b;  // viz: strip
        if (i == 0) {
            core = v;
        } else if (v != core) {
            cout << -1 << "\n";
            return 0;
        }
    }
    // The cheapest common score raises every a to the largest a and every b to the largest b.
    int big2 = *max_element(two.begin(), two.end());
    int big3 = *max_element(three.begin(), three.end());
    long long runs = 0;
    for (int i = 0; i < n; i++) {
        runs += (big2 - two[i]) + (big3 - three[i]);  // viz: runs
    }
    cout << runs << "\n";
    return 0;
}
