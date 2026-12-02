#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> t(n);
    for (auto &x : t) cin >> x;
    sort(t.begin(), t.end());   // shortest problems first
    // pre[k] = time of the k shortest problems; pre[0] = 0, and pre only grows
    vector<long long> pre(n + 1, 0);
    for (int k = 1; k <= n; k++) {
        pre[k] = pre[k - 1] + t[k - 1];   // viz: prefix
    }
    string out;
    while (q--) {
        long long b;
        cin >> b;
        // last k with pre[k] <= b, closed template (pre[0] = 0 always fits)
        int lo = 0, hi = n, ans = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (pre[mid] <= b) { ans = mid; lo = mid + 1; }
            else hi = mid - 1;
        }
        out += to_string(ans);   // viz: answer
        out += ' ';
        out += to_string(pre[ans]);
        out += '\n';
    }
    cout << out;
    return 0;
}
