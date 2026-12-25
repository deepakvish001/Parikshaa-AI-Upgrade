#include <bits/stdc++.h>
using namespace std;

long long totalHearings(int T, const vector<int>& l, const vector<int>& r) {
    const long long mod = 1000000007LL;
    int n = l.size();
    vector<pair<int, int>> items(n);
    for (int i = 0; i < n; i++) items[i] = {l[i], r[i]};
    sort(items.rbegin(), items.rend());
    vector<int> keys;
    vector<long long> chain;
    int end = INT_MAX;
    long long total = 0;
    for (int i = 0; i < n;) {
        int start = items[i].first;
        if (!chain.empty()) total = (total + (long long)((unsigned long long)chain.back() * (unsigned long long)(-keys.back() - start))) % mod;
        while (i < n && items[i].first == start) end = min(end, items[i++].second);
        int after = int(lower_bound(keys.begin(), keys.end(), -end) - keys.begin()) - 1;
        long long value = (long long)T - end + 1 + (after >= 0 ? chain[after] : 0);
        keys.push_back(-start);
        chain.push_back(value);  // viz: link
    }
    return (total + (long long)((unsigned long long)chain.back() * (unsigned long long)-keys.back())) % mod;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, T;
    cin >> n >> T;
    vector<int> l(n), r(n);
    for (int i = 0; i < n; i++) cin >> l[i] >> r[i];
    cout << totalHearings(T, l, r) << '\n';
    return 0;
}
