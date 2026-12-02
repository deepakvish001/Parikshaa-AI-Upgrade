#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int t = 0; t < q; t++) {
        long long x;  // up to 10^18 < 2^60
        cin >> x;
        // x & (x - 1) removes the lowest 1 bit. It is 0 exactly when x has a single 1 bit.
        // The brackets matter: == binds tighter than & in C++.
        long long low = x & (x - 1);
        if (low == 0) {
            out += "YES\n";  // viz: yes
        } else {
            int h = 63 - __builtin_clzll(x);  // index of the highest 1 bit (x > 0 here)
            long long ans = 1LL << (h + 1);  // viz: next
            out += to_string(ans);
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
