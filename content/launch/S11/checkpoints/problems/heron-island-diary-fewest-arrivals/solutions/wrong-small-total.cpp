#include <bits/stdc++.h>
using namespace std;

// low[i], high[i] is the range of day i (0-based). Return the smallest arrivals, or -1.
long long fewestArrivals(int n, long long x, long long y, const vector<long long>& low, const vector<long long>& high) {
    vector<long long> lo = low, hi = high;
    for (int i = n - 2; i >= 0; i--) {
        lo[i] = std::max(lo[i], lo[i + 1] - x);
        hi[i] = std::min(hi[i], hi[i + 1] + y);
    }
    for (int i = 0; i < n; i++)
        if (lo[i] > hi[i]) return -1;
    long long held = hi[0];
    int total = 0;
    for (int i = 1; i < n; i++) {
        long long after = std::min(std::max(held, lo[i]), hi[i]);  // viz: day
        total += (int)std::max(0LL, after - held);
        held = after;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long x, y;
    cin >> n >> x >> y;
    vector<long long> low(n), high(n);
    for (int i = 0; i < n; i++) cin >> low[i] >> high[i];
    cout << fewestArrivals(n, x, y, low, high) << '\n';
    return 0;
}
