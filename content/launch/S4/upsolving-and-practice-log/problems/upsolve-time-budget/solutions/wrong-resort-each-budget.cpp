#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every budget it sorts a fresh copy of the times and walks it.
// That is O(n log n) per budget, about 4 * 10^4 sorts of 6 * 10^4 numbers.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> t(n);
    for (auto &x : t) cin >> x;
    string out;
    while (q--) {
        long long b;
        cin >> b;
        vector<long long> s = t;
        sort(s.begin(), s.end());
        long long used = 0;
        int cnt = 0;
        while (cnt < n && used + s[cnt] <= b) used += s[cnt++];
        out += to_string(cnt);
        out += ' ';
        out += to_string(used);
        out += '\n';
    }
    cout << out;
    return 0;
}
