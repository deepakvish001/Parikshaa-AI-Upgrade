#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> s(n);
    for (auto &x : s) cin >> x;
    // cnt[r] = how many earlier players have a score change with remainder r (0 <= r < k).
    // k can be 10^9, so a map, not an array of size k.
    unordered_map<long long, int> cnt;
    cnt.reserve(2 * n + 1);
    long long pairs = 0;  // up to n * (n - 1) / 2, about 2 * 10^10
    for (int j = 0; j < n; j++) {
        // In C++ -1 % 4 is -1, so shift it into 0..k-1.
        long long r = ((s[j] % k) + k) % k;
        // The partner remainder: (r + need) % k == 0. For r = 0 it is 0, not k.
        long long need = (k - r) % k;
        auto it = cnt.find(need);
        long long c = (it == cnt.end()) ? 0 : it->second;
        // Count first (pairs with earlier players only), then add this player.
        pairs += c;  // viz: count
        cnt[r]++;
    }
    cout << pairs << "\n";
    return 0;
}
