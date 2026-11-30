#include <bits/stdc++.h>
using namespace std;

// Bug: k = ceil(log2(b / a)) in double. A double keeps only 53 bits, so near a * 2^k the
// rounding hides the difference: for b = 2^59 + 1, (double)b is exactly 2^59, and it prints 59
// instead of 60.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long a, b;
        cin >> a >> b;
        long long k = (long long)ceil(log2((double)b / (double)a));
        if (k < 0) k = 0;
        out += to_string(k);
        out += '\n';
    }
    cout << out;
    return 0;
}
