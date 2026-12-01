#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every asked price it walks all n trays. That is O(n) per question,
// about 4 * 10^9 steps for 6 * 10^4 trays and 7 * 10^4 absent prices.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    string out;
    while (q--) {
        long long x;
        cin >> x;
        bool found = false;
        for (int i = 0; i < n; i++) {
            if (a[i] == x) {
                found = true;
                break;
            }
        }
        out += found ? "YES\n" : "NO\n";
    }
    cout << out;
    return 0;
}
