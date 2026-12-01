#include <bits/stdc++.h>
using namespace std;

// Giving 1 star to all but child j changes every gap exactly like taking 1 star
// from child j. So each child must come down to the smallest count `low`:
// days = total - n * low. total reaches 8 * 10^13, so it is a long long.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    long long total = 0, low = LLONG_MAX;
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        if (x < low) low = x;
        total += x;                                                            // viz: scan
    }
    long long days = total - (long long)n * low;
    long long fin = low + days;
    string out = to_string(days) + " " + to_string(fin) + "\n";                // viz: answer
    cout << out;
    return 0;
}
