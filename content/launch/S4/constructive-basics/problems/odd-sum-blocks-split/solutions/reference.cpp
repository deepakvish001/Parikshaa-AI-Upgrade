#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, k;
        cin >> n >> k;
        // odd[j] = the page number (1-based) of the j-th odd entry
        vector<int> odd;
        for (int i = 0; i < n; i++) {
            long long x;
            cin >> x;
            if (x % 2 != 0) {   // -3 % 2 is -1 in C++, so test "not 0", never "== 1"
                odd.push_back(i + 1);   // viz: odd
            }
        }
        int cnt = (int)odd.size();
        if (cnt >= k && (cnt - k) % 2 == 0) {
            // booklets 1..k-1 end at the first k-1 odd entries; the last booklet ends at page n
            out += "YES\n";   // viz: yes
            for (int j = 0; j < k - 1; j++) {
                out += to_string(odd[j]);
                out += ' ';
            }
            out += to_string(n);
            out += '\n';
        } else {
            out += "NO\n";   // viz: no
        }
    }
    cout << out;
    return 0;
}
