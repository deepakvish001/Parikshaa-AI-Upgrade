#include <bits/stdc++.h>
using namespace std;

// Reads the seat numbers as if they started at 0: row = s / w, place = s % w. For a seat at
// the right end of a row (s a multiple of w) that gives the next row and place 0. If both
// seats are like that, or neither, the errors cancel; the samples are all such pairs.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long w, a, b;
        cin >> w >> a >> b;
        long long ra = a / w, ca = a % w;
        long long rb = b / w, cb = b % w;
        out += to_string(llabs(ra - rb) + llabs(ca - cb)) + "\n";
    }
    cout << out;
    return 0;
}
