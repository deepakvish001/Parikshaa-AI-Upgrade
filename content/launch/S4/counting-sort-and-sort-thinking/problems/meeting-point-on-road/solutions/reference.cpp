#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> x(n);
    for (auto& v : x) cin >> v;
    sort(x.begin(), x.end());  // viz: sorted
    // The smallest best point is the lower middle house, index (n - 1) / 2.
    long long p = x[(n - 1) / 2];  // viz: median
    // Up to 2 * 10^5 walks of up to 2 * 10^9 each: 4 * 10^14, so long long.
    long long total = 0;
    for (long long v : x) {
        total += llabs(v - p);  // viz: walk
    }
    cout << total << " " << p << "\n";
    return 0;
}
