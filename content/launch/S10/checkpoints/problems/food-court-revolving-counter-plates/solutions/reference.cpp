#include <bits/stdc++.h>
using namespace std;

// Plate i passes your seat at d[i], d[i] + L, ... and takes e[i] seconds. Return the finish second.
long long lastBite(long long L, const vector<long long>& d, const vector<long long>& e) {
    int n = d.size();
    vector<long long> done(1 << n, LLONG_MAX);
    done[0] = 0;
    for (int mask = 0; mask < (1 << n); mask++) {
        long long now = done[mask];
        for (int i = 0; i < n; i++) {
            if (mask >> i & 1) continue;
            long long end = now + (d[i] - now % L + L) % L + e[i];  // viz: eat
            int bigger = mask | 1 << i;
            done[bigger] = std::min(done[bigger], end);
        }
    }
    return done.back();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long L;
    cin >> n >> L;
    vector<long long> d(n), e(n);
    for (int i = 0; i < n; i++) cin >> d[i] >> e[i];
    cout << lastBite(L, d, e) << '\n';
    return 0;
}
