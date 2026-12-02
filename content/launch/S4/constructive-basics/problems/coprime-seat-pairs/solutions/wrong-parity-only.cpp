#include <bits/stdc++.h>
using namespace std;

// Mistake: checks only that the friends' tokens have different parity and forgets that their own
// team must have gcd 1, so for x = 3, y = 6 it prints a pairing with the team 3 6 (gcd 3).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, x, y;
        cin >> n >> x >> y;
        if ((x + y) % 2 == 0) {
            out += "-1\n";
            continue;
        }
        int a = min(x, y), b = max(x, y);
        vector<char> used(2 * n + 2, 0);
        used[x] = used[y] = 1;
        out += to_string(x) + " " + to_string(y) + "\n";
        if (a % 2 == 0) {
            used[1] = used[b + 1] = 1;
            out += "1 " + to_string(b + 1) + "\n";
        }
        int prev = 0;
        for (int v = 1; v <= 2 * n; v++) {
            if (used[v]) continue;
            if (prev == 0) prev = v;
            else {
                out += to_string(prev) + " " + to_string(v) + "\n";
                prev = 0;
            }
        }
    }
    cout << out;
    return 0;
}
