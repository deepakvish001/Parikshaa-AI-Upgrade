#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long n;
        cin >> n;
        // Slow: walks the sequence 1 step at a time, up to 10^18 steps for 1 query
        long long a = 0, b = 1;
        for (long long i = 0; i < n; i++) {
            long long c = (a + b) % MOD;
            a = b;
            b = c;
        }
        out += to_string(a);
        out += '\n';
    }
    cout << out;
    return 0;
}
