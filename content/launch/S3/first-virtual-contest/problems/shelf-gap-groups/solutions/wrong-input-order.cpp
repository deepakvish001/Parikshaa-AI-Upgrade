#include <bits/stdc++.h>
using namespace std;

// Bug: fills shelves in the order the jars arrive, without sorting. It keeps the smallest and
// the largest jar of the current shelf and opens a new shelf when the next jar would break
// max - min <= d. Jars of similar height that arrive far apart end up on different shelves:
// on sample 1, 8 1 15 4 9 2 with d = 3, it opens 6 shelves instead of 3.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        long long d;
        cin >> n >> d;
        vector<long long> a(n);
        for (auto &x : a) cin >> x;
        int shelves = 0;
        long long lo = 0, hi = 0;
        for (int i = 0; i < n; i++) {
            if (shelves == 0 || max(hi, a[i]) - min(lo, a[i]) > d) {
                shelves++;
                lo = hi = a[i];
            } else {
                lo = min(lo, a[i]);
                hi = max(hi, a[i]);
            }
        }
        out += to_string(shelves) + "\n";
    }
    cout << out;
    return 0;
}
