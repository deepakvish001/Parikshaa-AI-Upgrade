#include <bits/stdc++.h>
using namespace std;

// ways(k) = ways(k - 1) + 2 * ways(k - 2), ways(0) = ways(1) = 1.
// ways(60) = (2^61 + 1) / 3 is about 7.7 * 10^17: long long, not int.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        long long prev2 = 1, prev1 = 1;
        for (int k = 2; k <= n; k++) {
            long long cur = prev1 + 2 * prev2;                                 // viz: step
            prev2 = prev1;
            prev1 = cur;
        }
        out += to_string(prev1) + "\n";                                        // viz: answer
    }
    cout << out;
    return 0;
}
