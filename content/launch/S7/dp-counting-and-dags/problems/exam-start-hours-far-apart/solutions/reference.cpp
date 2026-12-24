#include <bits/stdc++.h>
using namespace std;

// paper i may start from lo[i] to hi[i]; neighbours differ by at least g. Return the count mod 1000000007.
int countTimetables(int h, int g, const vector<int>& lo, const vector<int>& hi) {
    const long long mod = 1000000007;
    vector<long long> prev(h + 1, 0), pre(h + 1, 0);
    for (int x = lo[0]; x <= hi[0]; x++) prev[x] = 1;
    for (size_t i = 1; i < lo.size(); i++) {
        for (int x = 1; x <= h; x++) pre[x] = (pre[x - 1] + prev[x]) % mod;
        vector<long long> cur(h + 1, 0);
        for (int x = lo[i]; x <= hi[i]; x++) {
            long long near = 0;
            if (g > 0) near = pre[std::min(h, x + g - 1)] - pre[std::max(0, x - g)];
            cur[x] = ((pre[h] - near) % mod + mod) % mod;  // viz: cell
        }
        prev = cur;
    }
    long long total = 0;
    for (long long v : prev) total = (total + v) % mod;
    return (int)total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, h, g;
    cin >> n >> h >> g;
    vector<int> lo(n), hi(n);
    for (int i = 0; i < n; i++) cin >> lo[i] >> hi[i];
    cout << countTimetables(h, g, lo, hi) << '\n';
    return 0;
}
