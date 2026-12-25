#include <bits/stdc++.h>
using namespace std;

// Return {count, longest}.
pair<long long, int> agreeingStretches(const vector<int>& a, const vector<int>& b) {
    mt19937_64 rng(chrono::steady_clock::now().time_since_epoch().count());
    vector<uint64_t> weight(100001);
    for (auto& w : weight) w = rng();
    int n = a.size();
    vector<pair<uint64_t, int>> at(n + 1);
    uint64_t total = 0;
    at[0] = {0, 0};
    for (int i = 0; i < n; i++) {
        total += weight[a[i]] - weight[b[i]];
        at[i + 1] = {total, i + 1};  // viz: night
    }
    sort(at.begin(), at.end());
    long long pairsFound = 0;
    int longest = 0, start = 0;
    for (int i = 1; i <= n; i++) {
        if (at[i].first != at[start].first) start = i;
        pairsFound += i - start;
        longest = std::max(longest, at[i].second - at[start].second);
    }
    return {pairsFound, longest};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), b(n);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    auto [pairsFound, longest] = agreeingStretches(a, b);
    cout << pairsFound << ' ' << longest << '\n';
    return 0;
}
