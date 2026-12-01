#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries every pair i < j of every case. The sum of n is capped, but one case
// can hold all 2 * 10^5 plots, and then it is about 2 * 10^10 pairs.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        long long L, R;
        cin >> n >> L >> R;
        vector<long long> a(n);
        for (auto& v : a) cin >> v;
        long long cnt = 0;
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++) {
                long long s = a[i] + a[j];
                if (L <= s && s <= R) cnt++;
            }
        out += to_string(cnt);
        out += '\n';
    }
    cout << out;
    return 0;
}
