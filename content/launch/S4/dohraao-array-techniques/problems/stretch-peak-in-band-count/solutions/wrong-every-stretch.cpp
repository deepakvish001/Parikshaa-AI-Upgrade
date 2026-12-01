#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: tries every stretch with a running maximum, n * (n + 1) / 2
// stretches, about 2 * 10^10 steps when n = 2 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long L, R;
    cin >> n >> L >> R;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    long long count = 0;
    for (int l = 0; l < n; l++) {
        long long peak = 0;
        for (int r = l; r < n; r++) {
            if (a[r] > peak) peak = a[r];
            if (peak >= L && peak <= R) count++;
        }
    }
    cout << count << "\n";
    return 0;
}
