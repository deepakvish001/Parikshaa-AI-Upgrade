#include <bits/stdc++.h>
using namespace std;

// p[i], t[i], s[i]: patrol, tent and school of scout i. Return the number of pairs.
long long watchPairs(int n, const vector<int>& p, const vector<int>& t, const vector<int>& s) {
    long long total = 0;
    vector<long long> key(n);
    for (int mask = 0; mask < 8; mask++) {
        for (int i = 0; i < n; i++) {
            long long a = (mask & 1) ? p[i] : 0;
            long long b = (mask & 2) ? t[i] : 0;
            long long c = (mask & 4) ? s[i] : 0;
            key[i] = (a << 40) | (b << 20) | c;
        }
        sort(key.begin(), key.end());
        long long same = 0, run = 0;
        for (int i = 0; i < n; i++) {
            run = (i > 0 && key[i] == key[i - 1]) ? run + 1 : 0;
            same += run;
        }
        total += __builtin_popcount(mask) % 2 ? -same : same;  // viz: mask
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n), t(n), s(n);
    for (int i = 0; i < n; i++) cin >> p[i] >> t[i] >> s[i];
    cout << watchPairs(n, p, t, s) << '\n';
    return 0;
}
