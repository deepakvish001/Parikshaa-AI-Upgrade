#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n), b(n);
    for (auto& x : a) cin >> x;
    for (auto& x : b) cin >> x;
    // The cheapest driver gets the longest route: one list up, the other down.
    sort(a.begin(), a.end());
    sort(b.begin(), b.end(), greater<long long>());  // viz: sorted
    long long total = 0;  // up to 10^5 * 10^12 = 10^17: 64-bit
    for (int i = 0; i < n; i++) {
        long long cost = a[i] * b[i];
        total += cost;  // viz: pair
    }
    cout << total << "\n";
    return 0;
}
