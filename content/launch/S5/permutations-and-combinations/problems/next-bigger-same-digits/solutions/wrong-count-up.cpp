#include <bits/stdc++.h>
using namespace std;

// Slow: counts up from n + 1 and checks the sorted digits of every number. Correct, but
// the gap can be about 10^18 (for 199999999999999999 the answer is 919999999999999999),
// and a -1 answer means walking to the next power of ten.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string res;
    while (t--) {
        long long n;
        cin >> n;
        string key = to_string(n);
        sort(key.begin(), key.end());
        int len = to_string(n).size();
        long long ans = -1;
        for (long long m = n + 1; (int)to_string(m).size() == len; m++) {
            string s = to_string(m);
            sort(s.begin(), s.end());
            if (s == key) {
                ans = m;
                break;
            }
        }
        res += to_string(ans);
        res += '\n';
    }
    cout << res;
    return 0;
}
