#include <bits/stdc++.h>
using namespace std;

// Mistake: correct, but walks the whole range again for every question: up to n * q steps,
// about 6 * 10^9 on the long-range tests.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    int q;
    cin >> s >> q;
    string out;
    for (int k = 0; k < q; k++) {
        int l, r;
        cin >> l >> r;
        int count = 0;
        for (int i = l; i < r; i++) {
            if (s[i - 1] == s[i]) count++;
        }
        out += to_string(count);
        out += '\n';
    }
    cout << out;
    return 0;
}
