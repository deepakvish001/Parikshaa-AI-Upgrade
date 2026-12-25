#include <bits/stdc++.h>
using namespace std;

long long soloSeconds(long long T, const vector<long long>& period) {
    int k = period.size();
    vector<long long> common(1 << k, 1);
    long long total = 0;
    for (int mask = 1; mask < (1 << k); mask++) {
        int low = __builtin_ctz(mask);
        long long before = common[mask & (mask - 1)];
        long long step = before / __gcd(before, period[low]);
        common[mask] = step > T / period[low] ? T + 1 : step * period[low];
        long long size = __builtin_popcount(mask);
        long long weight = size % 2 == 1 ? size : -size;
        if (size <= 2) total += weight * (T / common[mask]);  // viz: add
    }
    return total;
}

int main() {
    int k;
    long long T;
    cin >> k >> T;
    vector<long long> period(k);
    for (auto& p : period) cin >> p;
    cout << soloSeconds(T, period) << '\n';
    return 0;
}
