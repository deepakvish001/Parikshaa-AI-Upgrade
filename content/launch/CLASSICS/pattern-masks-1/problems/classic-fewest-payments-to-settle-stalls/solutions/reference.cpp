#include <bits/stdc++.h>
using namespace std;

// records holds {a, b, x}: shop a paid x for shop b. Return the fewest payments.
int fewestPayments(int n, const vector<array<int, 3>>& records) {
    vector<long long> balance(n + 1, 0);
    for (const auto& r : records) {
        balance[r[0]] += r[2];
        balance[r[1]] -= r[2];
    }
    vector<long long> openShops;
    for (long long v : balance)
        if (v != 0) openShops.push_back(v);
    int k = openShops.size();
    vector<long long> total(1 << k, 0);
    vector<int> groups(1 << k, 0);
    for (int mask = 1; mask < (1 << k); mask++) {
        total[mask] = total[mask & (mask - 1)] + openShops[__builtin_ctz(mask)];
        int top = 0;
        for (int rest = mask; rest; rest &= rest - 1) top = max(top, groups[mask ^ (rest & -rest)]);
        groups[mask] = top + (total[mask] == 0);  // viz: mask
    }
    return k - groups.back();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> records(m);
    for (auto& r : records) cin >> r[0] >> r[1] >> r[2];
    cout << fewestPayments(n, records) << '\n';
    return 0;
}
