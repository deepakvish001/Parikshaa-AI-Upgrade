#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> p(n);
    for (int i = 0; i < n; i++) cin >> p[i];
    sort(p.begin(), p.end());
    // After sorting, neighbouring posts are p[i - 1] and p[i]. With 1 post there is no gap: 0.
    // A gap can be 10^9 - (-10^9) = 2 * 10^9: that just fits in an int, long long keeps it safe.
    long long best = 0;
    for (int i = 1; i < n; i++) {
        long long gap = p[i] - p[i - 1];  // viz: gap
        if (gap > best) {
            best = gap;  // viz: better
        }
    }
    cout << best << "\n";
    return 0;
}
