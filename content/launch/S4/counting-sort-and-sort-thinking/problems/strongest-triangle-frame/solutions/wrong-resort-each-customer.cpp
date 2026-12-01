#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every customer it copies the sticks that fit, sorts them again and scans
// the neighbour triples. That is O(n log n) per customer, about 10^5 * 10^5 * 17 steps at the limits.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    string out;
    vector<long long> s;
    s.reserve(n);
    for (int k = 0; k < q; k++) {
        long long x;
        cin >> x;
        s.clear();
        for (long long v : a)
            if (v <= x) s.push_back(v);
        sort(s.begin(), s.end());
        long long best = 0;
        for (int i = (int)s.size() - 1; i >= 2; i--)
            if (s[i - 2] + s[i - 1] > s[i]) {
                best = s[i - 2] + s[i - 1] + s[i];
                break;
            }
        out += to_string(best);
        out += '\n';
    }
    cout << out;
    return 0;
}
