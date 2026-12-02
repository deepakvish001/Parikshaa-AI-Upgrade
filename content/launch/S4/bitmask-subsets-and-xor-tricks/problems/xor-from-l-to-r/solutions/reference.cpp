#include <bits/stdc++.h>
using namespace std;

// f(n) = 0 ^ 1 ^ 2 ^ ... ^ n. It follows a cycle of length 4 in n mod 4.
long long xorUpto(long long n) {
    long long m = n % 4;
    long long res;
    if (m == 0) res = n;
    else if (m == 1) res = 1;
    else if (m == 2) res = n + 1;
    else res = 0;
    return res;  // viz: upto
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int k = 0; k < q; k++) {
        long long l, r;  // up to 10^18: 64-bit
        cin >> l >> r;
        // f(l - 1) holds 1 .. l - 1, and XOR cancels them out of f(r). f(0) = 0.
        long long ans = xorUpto(r) ^ xorUpto(l - 1);  // viz: answer
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
