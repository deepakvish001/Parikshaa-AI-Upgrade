#include <bits/stdc++.h>
using namespace std;

// Bug: the walk down stops at 0 instead of 1, and 0 has no repeated digit, so for y = 1
// it prints 0 as the year before. There is no year 0: the answer is -1.
bool distinctDigits(int v) {
    bool seen[10] = {false};
    while (v > 0) {
        if (seen[v % 10]) return false;
        seen[v % 10] = true;
        v /= 10;
    }
    return true;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int y;
        cin >> y;
        int p = y - 1;
        while (p >= 0 && !distinctDigits(p)) p--;
        int q = y + 1;
        while (!distinctDigits(q)) q++;
        cout << p << ' ' << q << '\n';
    }
    return 0;
}
