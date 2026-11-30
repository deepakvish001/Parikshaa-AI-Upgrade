#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    // a[1..n] are the hours; a[0] is unused, so hour i is a[i].
    vector<int> a(n + 1, 0), ev(n + 1, 0), pre(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    // ev[i] = 1 if reading i is even. In C++, -7 % 2 is -1, never 1, so test "== 0".
    // pre[i] = how many of the readings 1..i are even; it is at most n, so int is enough.
    for (int i = 1; i <= n; i++) {
        ev[i] = (a[i] % 2 == 0) ? 1 : 0;
        pre[i] = pre[i - 1] + ev[i];   // viz: build
    }
    string out;
    out.reserve((size_t)q * 7);
    for (int k = 0; k < q; k++) {
        int l, r;
        cin >> l >> r;
        int cnt = pre[r] - pre[l - 1];
        out += to_string(cnt);   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
