#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long t;
    cin >> n >> k >> t;
    vector<long long> r(n);
    for (auto& x : r) cin >> x;
    // Average >= t is the same as total >= t * k, with no division. Up to 2 * 10^14, so long long.
    long long need = t * k;
    long long total = 0;
    for (int i = 0; i < k; i++) total += r[i];  // the first window, hours 1..k (0-based 0..k-1)
    int heavy = (total >= need) ? 1 : 0;  // viz: first
    // Slide: reading i comes in, reading i - k leaves (0-based). The last window ends at i = n - 1.
    for (int i = k; i < n; i++) {
        total += r[i] - r[i - k];  // viz: slide
        if (total >= need) {
            heavy++;  // viz: heavy
        }
    }
    cout << heavy << "\n";
    return 0;
}
