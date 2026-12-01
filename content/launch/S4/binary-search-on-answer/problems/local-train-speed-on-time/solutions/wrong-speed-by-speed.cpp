#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries the speeds 1, 2, 3, ... and stops at the first that fits.
// That is O(answer * n): with 10^5 legs and an answer near 10^6 it is about 10^11 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string hs;
    cin >> n >> hs;
    size_t dot = hs.find('.');
    long long h = stoll(hs.substr(0, dot)) * 100 + stoll(hs.substr(dot + 1));
    vector<long long> d(n);
    long long mx = 0;
    for (auto &x : d) {
        cin >> x;
        mx = max(mx, x);
    }
    for (long long s = 1; s <= 100 * mx; s++) {
        long long hours = 0;
        for (int i = 0; i + 1 < n; i++) hours += (d[i] + s - 1) / s;
        if (100 * hours + (100 * d[n - 1] + s - 1) / s <= h) {
            cout << s << '\n';
            return 0;
        }
    }
    cout << -1 << '\n';
    return 0;
}
