#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long a, b;
        int k;
        cin >> a >> b >> k;
        long long m = 1;
        for (int i = 0; i < k; i++) m *= 10;  // m = 10^k <= 10^9
        long long base = a % m;  // a can be 10^18: reduce it first, so base < 10^9
        long long result = 1 % m;  // x^0 = 1, and the statement says 0^0 = 1 too
        long long e = b;
        while (e > 0) {
            // result, base < 10^9, so every product is < 10^18 and fits in long long
            if (e % 2 == 1) {
                result = result * base % m;  // viz: take
            }
            base = base * base % m;  // viz: square
            e /= 2;
        }
        string s = to_string(result);
        string line = string(k - s.size(), '0') + s;  // viz: print
        out += line;
        out += '\n';
    }
    cout << out;
    return 0;
}
