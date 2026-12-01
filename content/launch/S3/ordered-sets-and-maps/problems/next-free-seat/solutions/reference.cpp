#include <bits/stdc++.h>
using namespace std;

// set<int> free holds the seats nobody has yet, in sorted order. lower_bound(s) is the
// smallest free seat >= s in O(log n); erase(it) marks it taken. end() means no free seat
// is at s or to its right.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    set<int> freeSeats;
    for (int x = 1; x <= n; x++) freeSeats.insert(freeSeats.end(), x);  // sorted input: O(n)
    string out;
    for (int j = 0; j < q; j++) {
        int s;
        cin >> s;
        auto it = freeSeats.lower_bound(s);
        if (it == freeSeats.end()) {
            out += "NONE\n";                                                   // viz: none
        } else {
            int seat = *it;
            freeSeats.erase(it);
            out += to_string(seat) + '\n';                                     // viz: give
        }
    }
    cout << out;
    return 0;
}
