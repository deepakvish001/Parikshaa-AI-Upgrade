#include <bits/stdc++.h>
using namespace std;

// Bug: the final digit as x % 9. That is right for most numbers, but a multiple of 9 ends at the
// digit 9, and x % 9 gives 0: on sample 1 the line for 999 is "2 0" instead of "2 9".
long long digitSum(long long v) {
    long long s = 0;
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
        long long x;
        cin >> x;
        long long y = x;
        int steps = 0;
        while (y >= 10) {
            y = digitSum(y);
            steps++;
        }
        out += to_string(steps) + " " + to_string(x % 9) + "\n";
    }
    cout << out;
    return 0;
}
