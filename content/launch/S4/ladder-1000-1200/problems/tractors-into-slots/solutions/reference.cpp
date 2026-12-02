#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> x(n);
    for (auto &v : x) cin >> v;
    sort(x.begin(), x.end());
    // The k-th smallest position is driven to slot k. Up to about 2 * 10^14 metres: long long.
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long slot = i + 1;
        total += llabs(x[i] - slot);  // viz: pair
    }
    cout << total << "\n";  // viz: done
    return 0;
}
