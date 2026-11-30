#include <bits/stdc++.h>
using namespace std;

// Areas are long long, but the running totals are kept in a vector<int>: every total past
// 2147483647 is cut down to 32 bits when it is stored.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> pre(n + 1, 0);
    vector<long long> areas(n);
    for (int i = 1; i <= n; i++) {
        long long w, h;
        cin >> w >> h;
        long long area = w * h;
        areas[i - 1] = area;
        pre[i] = pre[i - 1] + area;
    }
    // Sorted areas: the fields with area >= A start at lower_bound(A).
    sort(areas.begin(), areas.end());
    string out;
    for (int qi = 0; qi < q; qi++) {
        int type;
        cin >> type;
        long long ans;
        if (type == 1) {
            int l, r;
            cin >> l >> r;
            ans = pre[r] - pre[l - 1];
        } else {
            long long A;
            cin >> A;
            ans = n - (lower_bound(areas.begin(), areas.end(), A) - areas.begin());
        }
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
