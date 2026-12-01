#include <bits/stdc++.h>
using namespace std;

// Bug: counts the free numbers below d[i] as d[i] - i instead of d[i] - 1 - i (it counts d[i]
// itself as free). When locker k + i is taken, it is printed as the answer.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> d(n);
    for (auto &x : d) cin >> x;
    sort(d.begin(), d.end());
    d.erase(unique(d.begin(), d.end()), d.end());
    long long m = d.size();
    string out;
    while (q--) {
        long long k;
        cin >> k;
        long long lo = 0, hi = m - 1, pos = m;
        while (lo <= hi) {
            long long mid = lo + (hi - lo) / 2;
            if (d[mid] - mid >= k) {
                pos = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        out += to_string(k + pos);
        out += '\n';
    }
    cout << out;
    return 0;
}
