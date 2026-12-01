#include <bits/stdc++.h>
using namespace std;

// The sides fit in an int, so they are read as int. But then w * h is an int product: it
// overflows past 2147483647 before it is stored in the long long area.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> pre(n + 1, 0), areas(n);
    for (int i = 1; i <= n; i++) {
        int w, h;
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
