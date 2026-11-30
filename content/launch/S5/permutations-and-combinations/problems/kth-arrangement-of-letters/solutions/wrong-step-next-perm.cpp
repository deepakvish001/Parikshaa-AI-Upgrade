#include <bits/stdc++.h>
using namespace std;

// Slow: starts from the sorted word and calls next_permutation k - 1 times. Correct, but
// k can be about 2.4 * 10^18, so it never finishes in time.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string res;
    while (t--) {
        string s;
        long long k;
        cin >> s >> k;
        sort(s.begin(), s.end());
        for (long long step = 1; step < k; step++) next_permutation(s.begin(), s.end());
        res += s;
        res += '\n';
    }
    cout << res;
    return 0;
}
