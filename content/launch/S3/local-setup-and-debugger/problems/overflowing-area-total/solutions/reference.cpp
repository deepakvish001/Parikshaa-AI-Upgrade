#include <bits/stdc++.h>
using namespace std;

// Each side fits in an int, but an area reaches 10^18 and a total 4 * 10^18. So the sides are
// read as long long: then w * h is a 64-bit product. With int w, h the product is done in int
// and overflows BEFORE it is stored in the long long.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> pre(n + 1, 0), areas(n);
    for (int i = 1; i <= n; i++) {
        long long w, h;
        cin >> w >> h;
        long long area = w * h;
        areas[i - 1] = area;
        pre[i] = pre[i - 1] + area;                                            // viz: area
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
            ans = pre[r] - pre[l - 1];                                         // viz: sum
        } else {
            long long A;
            cin >> A;
            ans = n - (lower_bound(areas.begin(), areas.end(), A) - areas.begin()); // viz: count
        }
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
