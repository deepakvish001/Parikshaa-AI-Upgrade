#include <bits/stdc++.h>
using namespace std;

// Bug: tests pre[mid] < b, so a plan that uses exactly the whole budget is refused.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> t(n);
    for (auto &x : t) cin >> x;
    sort(t.begin(), t.end());
    vector<long long> pre(n + 1, 0);
    for (int k = 1; k <= n; k++) pre[k] = pre[k - 1] + t[k - 1];
    string out;
    while (q--) {
        long long b;
        cin >> b;
        int lo = 0, hi = n, ans = 0;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (pre[mid] < b) { ans = mid; lo = mid + 1; }
            else hi = mid - 1;
        }
        out += to_string(ans);
        out += ' ';
        out += to_string(pre[ans]);
        out += '\n';
    }
    cout << out;
    return 0;
}
