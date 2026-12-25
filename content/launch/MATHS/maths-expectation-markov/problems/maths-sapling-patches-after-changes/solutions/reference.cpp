#include <bits/stdc++.h>
using namespace std;

// p holds n percents, changes holds (i, x) with i from 1. Return q + 1 numbers.
vector<long long> patchForecast(int n, const vector<int>& p, const vector<pair<int, int>>& changes) {
    vector<long long> a(n + 2, 0);
    for (int i = 1; i <= n; i++) a[i] = p[i - 1];
    long long total = 0;
    for (int i = 1; i <= n; i++) {
        total += a[i] * (100 - a[i - 1]);  // viz: build
    }
    vector<long long> out = {total};
    for (auto [i, x] : changes) {
        long long before = a[i] * (100 - a[i - 1]) + (i < n ? a[i + 1] * (100 - a[i]) : 0);
        a[i] = x;
        long long after = a[i] * (100 - a[i - 1]) + (i < n ? a[i + 1] * (100 - a[i]) : 0);
        total += after - before;
        out.push_back(total);  // viz: change
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> p(n);
    for (int& x : p) cin >> x;
    vector<pair<int, int>> changes(q);
    for (auto& c : changes) cin >> c.first >> c.second;
    vector<long long> out = patchForecast(n, p, changes);
    for (size_t k = 0; k < out.size(); k++) cout << (k ? " " : "") << out[k];
    cout << '\n';
    return 0;
}
