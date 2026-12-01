#include <bits/stdc++.h>
using namespace std;

// Slow: starts from the sorted word and calls next_permutation until it reaches the
// given word, counting the steps. Correct, but the rank can be about 2.4 * 10^18.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string res;
    while (t--) {
        string w;
        cin >> w;
        string s = w;
        sort(s.begin(), s.end());
        long long pos = 1;
        while (s != w) {
            next_permutation(s.begin(), s.end());
            pos++;
        }
        res += to_string(pos);
        res += '\n';
    }
    cout << res;
    return 0;
}
