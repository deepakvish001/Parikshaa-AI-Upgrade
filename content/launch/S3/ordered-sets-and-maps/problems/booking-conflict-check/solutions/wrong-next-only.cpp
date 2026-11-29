#include <bits/stdc++.h>
using namespace std;

// Bug: checks only the first booking that starts at or after l. A booking that starts before
// l but is still running at l is never looked at: with [10, 20) accepted, [15, 25) is accepted.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    map<int, int> booked;
    string out;
    for (int j = 0; j < n; j++) {
        int l, r;
        cin >> l >> r;
        auto it = booked.lower_bound(l);
        if (it != booked.end() && it->first < r) {
            out += "REJECT\n";
        } else {
            booked.emplace_hint(it, l, r);
            out += "ACCEPT\n";
        }
    }
    cout << out;
    return 0;
}
