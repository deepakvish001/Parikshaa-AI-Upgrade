#include <bits/stdc++.h>
using namespace std;

// SLOW: copies every window, sorts it and takes the lower middle value. Correct, but O(n * k log k):
// about 10^10 steps for 6 * 10^4 days with windows of 3 * 10^4.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, k;
        cin >> n >> k;
        vector<long long> a(n);
        for (auto& x : a) cin >> x;
        vector<long long> w(k);
        string out;
        for (int s = 0; s + k <= n; s++) {
            copy(a.begin() + s, a.begin() + s + k, w.begin());
            sort(w.begin(), w.end());
            if (s) out += ' ';
            out += to_string(w[(k + 1) / 2 - 1]);
        }
        cout << out << '\n';
    }
    return 0;
}
