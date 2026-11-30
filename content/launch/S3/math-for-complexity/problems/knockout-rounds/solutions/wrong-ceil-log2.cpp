#include <bits/stdc++.h>
using namespace std;

// Bug: log2 on a double. For n = 2^50 + 1 the true log2 is 50.0000000000000013,
// but the nearest double is exactly 50, so ceil gives 50 rounds instead of 51.
int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        int rounds = (int)ceil(log2((double)n));
        cout << rounds << " " << n - 1 << "\n";
    }
    return 0;
}
