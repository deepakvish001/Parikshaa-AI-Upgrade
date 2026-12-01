#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries every pair of poles. That is n(n - 1) / 2 pairs,
// about 2 * 10^10 for 2 * 10^5 poles.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> h(n);
    for (auto& x : h) cin >> x;
    long long best = 0;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            long long area = (long long)(j - i) * min(h[i], h[j]);
            if (area > best) best = area;
        }
    }
    cout << best << '\n';
    return 0;
}
