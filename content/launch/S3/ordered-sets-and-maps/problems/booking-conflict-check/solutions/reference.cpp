#include <bits/stdc++.h>
using namespace std;

// map<int, int> booked: start -> end of every accepted booking, sorted by start. Accepted
// bookings never overlap, so only 2 can clash with [l, r): the first one starting at or after
// l (lower_bound) and the one just before it. Touching ends (end == l or start == r) are fine.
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
        bool clash = false;
        if (it != booked.end() && it->first < r) clash = true;            // the next one starts too early
        if (it != booked.begin() && prev(it)->second > l) clash = true;   // the one before ends too late
        if (clash) {
            out += "REJECT\n";                                                 // viz: reject
        } else {
            booked.emplace_hint(it, l, r);
            out += "ACCEPT\n";                                                 // viz: accept
        }
    }
    cout << out;
    return 0;
}
