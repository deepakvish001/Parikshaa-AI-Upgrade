#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    // px[i] = XOR of the first i codes. px[0] = 0, because x ^ 0 = x: XOR of no codes is 0.
    vector<int> px(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        px[i] = px[i - 1] ^ a[i - 1];   // viz: build
    }
    string out;
    for (int k = 0; k < q; k++) {
        int l, r;
        cin >> l >> r;
        // px[l - 1] holds lockers 1..l-1 a second time, and x ^ x = 0 cancels them.
        int ans = px[r] ^ px[l - 1];
        out += to_string(ans);   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
