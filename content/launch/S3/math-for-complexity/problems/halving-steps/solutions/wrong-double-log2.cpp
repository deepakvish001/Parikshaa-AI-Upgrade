#include <bits/stdc++.h>
using namespace std;

// Bug: log2 works on a double. For n = 2^k - 1 with k >= 49 the result rounds up to exactly k,
// so the cast gives k instead of k - 1.
int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << (int)log2((double)n) << "\n";
    }
    return 0;
}
