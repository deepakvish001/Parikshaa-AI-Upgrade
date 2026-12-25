#include <bits/stdc++.h>
using namespace std;

long long cheapestSearch(const vector<long long>& w, const vector<pair<long long, vector<int>>>& tests) {
    int n = w.size(), size = 1 << n;
    vector<pair<long long, int>> lists;
    for (const auto& [price, towers] : tests) {
        int mask = 0;
        for (int t : towers) mask |= 1 << (t - 1);
        lists.push_back({price, mask});
    }
    const long long huge = 1000000000000000000LL;
    vector<long long> weight(size, 0), best(size, huge);
    for (int mask = 1; mask < size; mask++) {
        weight[mask] = weight[mask & (mask - 1)] + w[__builtin_ctz(mask)];
        if ((mask & (mask - 1)) == 0) {
            best[mask] = 0;
            continue;
        }
        long long value = huge;
        for (auto [price, listed] : lists) {
            int yes = mask & listed;
            if (yes == 0 || yes == mask) continue;
            int total = price * weight[mask] + best[yes] + best[mask ^ yes];  // viz: split
            value = min(value, (long long)total);
        }
        best[mask] = value;
    }
    return best[size - 1] < huge ? best[size - 1] : -1;
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<long long> w(n);
    for (auto& x : w) cin >> x;
    vector<pair<long long, vector<int>>> tests(m);
    for (auto& [price, towers] : tests) {
        int s;
        cin >> price >> s;
        towers.resize(s);
        for (int& t : towers) cin >> t;
    }
    cout << cheapestSearch(w, tests) << '\n';
    return 0;
}
