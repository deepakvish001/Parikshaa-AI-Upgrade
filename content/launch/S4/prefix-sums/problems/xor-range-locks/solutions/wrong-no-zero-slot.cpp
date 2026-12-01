#include <bits/stdc++.h>
using namespace std;

// Bug: no empty slot at the front. px[0] = a[0], so px[i] is the XOR of lockers 1..i+1, but the
// answer still uses px[r - 1] ^ px[l - 1]. That cancels lockers 1..l, so locker l itself is lost
// (and a question with l = 1 drops the first code).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<int> px(n);
    px[0] = a[0];
    for (int i = 1; i < n; i++) px[i] = px[i - 1] ^ a[i];
    string out;
    for (int k = 0; k < q; k++) {
        int l, r;
        cin >> l >> r;
        out += to_string(px[r - 1] ^ px[l - 1]);
        out += '\n';
    }
    cout << out;
    return 0;
}
