#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n + 1, 0);  // readings a[1..n]; a[0] is unused
    for (int i = 1; i <= n; i++) cin >> a[i];
    // px[i] = a[1] ^ a[2] ^ ... ^ a[i], and px[0] = 0 (the XOR of no readings).
    vector<int> px(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        px[i] = px[i - 1] ^ a[i];  // viz: build
    }
    int total = px[n];
    int q;
    cin >> q;
    string out;
    for (int k = 0; k < q; k++) {
        int l, r;
        cin >> l >> r;
        // px[l - 1] holds readings 1 .. l - 1; XOR cancels them out of px[r].
        int inside = px[r] ^ px[l - 1];
        int rest = total ^ inside;  // viz: ask
        out += to_string(inside);
        out += ' ';
        out += to_string(rest);
        out += '\n';
    }
    cout << out;
    return 0;
}
