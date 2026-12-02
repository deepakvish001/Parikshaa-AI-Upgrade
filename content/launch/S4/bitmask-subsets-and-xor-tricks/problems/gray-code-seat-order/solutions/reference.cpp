#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    string out;
    while (q--) {
        string kind;
        unsigned long long val;
        cin >> kind >> val;
        unsigned long long ans;
        if (kind == "pos") {
            unsigned long long i = val;
            ans = i ^ (i >> 1);   // viz: pos
        } else {
            unsigned long long v = val;
            // bit b of the seat = XOR of the bits b, b + 1, ..., n - 1 of the code
            ans = 0;
            unsigned long long x = v;
            while (x) {
                ans ^= x;   // viz: undo
                x >>= 1;
            }
        }
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
