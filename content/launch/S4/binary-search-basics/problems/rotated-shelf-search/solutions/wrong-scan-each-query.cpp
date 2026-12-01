#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every asked number it walks the sheet from the start. That is O(n) per question,
// about 5 * 10^9 steps for 6 * 10^4 numbers and 8.5 * 10^4 questions that are mostly missing.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    string out;
    while (q--) {
        long long x;
        cin >> x;
        int ans = -1;
        for (int i = 0; i < n; i++) {
            if (a[i] == x) {
                ans = i + 1;
                break;
            }
        }
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
