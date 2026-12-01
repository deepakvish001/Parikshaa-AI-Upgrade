#include <bits/stdc++.h>
using namespace std;

// Bug: x is read into an int. 10^18 does not fit: cin stores 2147483647, sets its fail flag,
// and every later read fails too, so the rest of the answers are garbage.
int digitSum(int v) {
    int s = 0;
    while (v > 0) {
        s += v % 10;
        v /= 10;
    }
    return s;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int j = 0; j < q; j++) {
        int x;
        cin >> x;
        int last = x == 0 ? 0 : 1 + (x - 1) % 9;
        int y = x;
        int steps = 0;
        while (y >= 10) {
            y = digitSum(y);
            steps++;
        }
        out += to_string(steps) + " " + to_string(last) + "\n";
    }
    cout << out;
    return 0;
}
