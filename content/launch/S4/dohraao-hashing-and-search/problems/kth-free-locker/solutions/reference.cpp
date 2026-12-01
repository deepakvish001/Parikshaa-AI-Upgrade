#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> d(n);
    for (auto &x : d) cin >> x;
    sort(d.begin(), d.end());
    d.erase(unique(d.begin(), d.end()), d.end());   // the taken lockers, sorted, each once
    long long m = d.size();
    // Below d[i] there are d[i] - 1 numbers; i of them are taken, so d[i] - 1 - i are free.
    // This grows with i. For a question k, find the first i with d[i] - 1 - i >= k:
    // exactly i taken lockers lie below the answer, so the answer is k + i.
    string out;
    while (q--) {
        long long k;
        cin >> k;
        long long lo = 0, hi = m - 1, pos = m;   // pos = m: every taken locker is below the answer
        while (lo <= hi) {
            long long mid = lo + (hi - lo) / 2;
            if (d[mid] - 1 - mid >= k) {
                pos = mid;
                hi = mid - 1;   // viz: yes
            } else {
                lo = mid + 1;   // viz: no
            }
        }
        out += to_string(k + pos);
        out += '\n';
    }
    cout << out;
    return 0;
}
