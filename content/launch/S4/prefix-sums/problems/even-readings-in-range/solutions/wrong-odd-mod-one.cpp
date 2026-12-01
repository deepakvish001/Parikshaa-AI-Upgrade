#include <bits/stdc++.h>
using namespace std;

// Bug: counts the ODD readings with "x % 2 == 1" and answers (r - l + 1) - odd. In C++,
// -7 % 2 is -1, not 1, so a negative odd reading is not counted as odd and ends up
// counted as even.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> odd(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        int x;
        cin >> x;
        odd[i] = odd[i - 1] + (x % 2 == 1 ? 1 : 0);
    }
    while (q--) {
        int l, r;
        cin >> l >> r;
        cout << (r - l + 1) - (odd[r] - odd[l - 1]) << '\n';
    }
    return 0;
}
