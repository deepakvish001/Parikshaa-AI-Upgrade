#include <bits/stdc++.h>
using namespace std;

// Guess: "every number must divide the largest one; then double it while it is smaller".
// Divisibility is not enough: 3 divides 9, but doubling 3 gives 6, 12, ... never 9.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> a(n);
        for (auto& x : a) cin >> x;
        long long mx = *max_element(a.begin(), a.end());
        bool ok = true;
        long long moves = 0;
        for (long long x : a) {
            if (mx % x != 0) { ok = false; break; }
            while (x * 2 <= mx) { x *= 2; moves++; }
        }
        out += (ok ? to_string(moves) : string("-1")) + "\n";
    }
    cout << out;
    return 0;
}
