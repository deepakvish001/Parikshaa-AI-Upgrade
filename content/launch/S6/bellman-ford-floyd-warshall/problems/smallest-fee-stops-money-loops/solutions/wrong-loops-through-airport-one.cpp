#include <bits/stdc++.h>
using namespace std;

int smallestFee(int n, const vector<array<int, 3>>& flights) {
    auto pays = [&](int fee) {
        vector<long long> low(n + 1, 1000000000000LL);
        low[1] = 0;
        for (int round = 0; round < n; round++) {
            bool changed = false;
            for (const auto& [u, v, w] : flights) {
                if (low[u] < 100000000000LL && low[u] + w + fee < low[v]) {
                    low[v] = low[u] + w + fee;
                    changed = true;
                }
            }
            if (!changed) return false;
        }
        return true;
    };
    int left = 0, right = 0;
    for (const auto& f : flights) right = max(right, -f[2]);
    while (left < right) {
        int mid = (left + right) / 2;  // viz: guess
        if (pays(mid)) {
            left = mid + 1;  // viz: small
        } else {
            right = mid;  // viz: enough
        }
    }
    return left;
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> flights(m);
    for (auto& f : flights) cin >> f[0] >> f[1] >> f[2];
    cout << smallestFee(n, flights) << '\n';
    return 0;
}
