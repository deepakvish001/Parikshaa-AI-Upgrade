#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long w, a, b;
        cin >> w >> a >> b;
        // Seats are numbered from 1, so shift to 0 first, divide, and shift back.
        long long ra = (a - 1) / w + 1, ca = (a - 1) % w + 1;                  // viz: seat-a
        long long rb = (b - 1) / w + 1, cb = (b - 1) % w + 1;                  // viz: seat-b
        out += to_string(llabs(ra - rb) + llabs(ca - cb)) + "\n";              // viz: answer
    }
    cout << out;
    return 0;
}
