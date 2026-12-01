#include <bits/stdc++.h>
using namespace std;

// Wrong greedy: drivers are served in input order, and each one gets the shortest route
// still free, the cheapest choice for that driver right now. It ignores the rates, so an
// expensive driver who comes late can be left with a long route.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n), b(n);
    for (auto& x : a) cin >> x;
    for (auto& x : b) cin >> x;
    sort(b.begin(), b.end());
    long long total = 0;
    for (int i = 0; i < n; i++) total += a[i] * b[i];  // driver i takes the i-th shortest route
    cout << total << "\n";
    return 0;
}
