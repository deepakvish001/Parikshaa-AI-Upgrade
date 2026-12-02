#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: walks the pages 1..N and adds the popcount of each. O(N) per query: a single
// N = 10^15 is 10^15 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long n;
        cin >> n;
        long long total = 0;
        for (long long x = 1; x <= n; x++) total += __builtin_popcountll(x);
        out += to_string(total);
        out += '\n';
    }
    cout << out;
    return 0;
}
