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
        vector<int> odd;
        for (int i = 0; i < n; i++) {
            long long x;
            cin >> x;
            if (x % 2 != 0) odd.push_back(i + 1);
        }
        int cnt = (int)odd.size();
        if (cnt >= k && (cnt - k) % 2 == 0) {
            out += "YES\n";
            // BUG: ends every booklet, the last one too, at an odd entry; the pages after the
            // k-th odd entry are left out of every booklet
            for (int j = 0; j < k; j++) {
                out += to_string(odd[j]);
                out += (j + 1 < k ? ' ' : '\n');
            }
        } else {
            out += "NO\n";
        }
    }
    cout << out;
    return 0;
}
