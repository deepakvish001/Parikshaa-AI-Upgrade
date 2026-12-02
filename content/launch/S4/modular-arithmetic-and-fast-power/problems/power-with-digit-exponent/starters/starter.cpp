#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

long long solve(long long a, const string& b) {
    // TODO: b is the exponent as a string of up to 10^5 digits.
    // Return a^b mod 1000000007 (with 0^0 = 1).
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    for (int i = 0; i < q; i++) {
        long long a;
        string b;
        cin >> a >> b;
        cout << solve(a, b) << "\n";
    }
    return 0;
}
