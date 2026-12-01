#include <bits/stdc++.h>
using namespace std;

// Walk down from y - 1 and up from y + 1. The walk up ends by 9012 (all digits different,
// and above every y <= 9000), so each test checks at most a few hundred years.
bool distinctDigits(int v) {
    bool seen[10] = {false};
    while (v > 0) {
        int d = v % 10;
        if (seen[d]) return false;
        seen[d] = true;
        v /= 10;
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int y;
        cin >> y;
        int p = y - 1;
        while (p >= 1 && !distinctDigits(p)) p--;
        int before = p >= 1 ? p : -1;                                          // viz: before
        int q = y + 1;
        while (!distinctDigits(q)) q++;
        out += to_string(before) + " " + to_string(q) + "\n";                  // viz: answer
    }
    cout << out;
    return 0;
}
