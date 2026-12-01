#include <bits/stdc++.h>
using namespace std;

// Correct but slow: at every position where a roof starts or ends, it looks at every roof to find
// the tallest one that covers it. That is 2n positions times n roofs: about 3 * 10^9 checks for
// n = 40000.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> l(n), r(n), h(n), xs;
    for (int i = 0; i < n; i++) {
        cin >> l[i] >> r[i] >> h[i];
        xs.push_back(l[i]);
        xs.push_back(r[i]);
    }
    sort(xs.begin(), xs.end());
    xs.erase(unique(xs.begin(), xs.end()), xs.end());
    vector<pair<long long, long long>> out;
    long long prev = 0;
    for (long long x : xs) {
        long long cur = 0;
        for (int i = 0; i < n; i++)
            if (l[i] <= x && x < r[i] && h[i] > cur) cur = h[i];
        if (cur != prev) {
            out.push_back({x, cur});
            prev = cur;
        }
    }
    string s = to_string(out.size()) + "\n";
    for (auto& p : out) s += to_string(p.first) + " " + to_string(p.second) + "\n";
    cout << s;
    return 0;
}
