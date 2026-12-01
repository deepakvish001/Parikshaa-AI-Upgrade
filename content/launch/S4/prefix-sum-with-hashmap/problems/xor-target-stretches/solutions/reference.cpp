#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long x;
    cin >> n >> x;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    // seen[p] = how many prefixes so far (the empty prefix included) have the XOR p
    unordered_map<long long, long long> seen;
    seen.reserve(2 * n + 2);
    seen[0] = 1;
    long long pre = 0, ans = 0;
    for (int i = 0; i < n; i++) {
        pre ^= a[i];
        long long need = pre ^ x;
        auto it = seen.find(need);
        if (it != seen.end()) ans += it->second;
        seen[pre]++;   // viz: step
    }
    cout << ans << "\n";
    return 0;
}
