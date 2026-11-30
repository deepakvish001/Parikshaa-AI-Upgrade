#include <bits/stdc++.h>
using namespace std;

int deepest = 0;  // set this to the frame number of the deepest call (the first call is frame 1)

// Return f(n): f(1) = 0, f(n) = 1 + f(n / 2) for even n, 1 + f(n - 1) for odd n > 1.
// level is the number of this frame; call the next one with level + 1. n can be 10^18.
int steps(long long n, int level) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long n;
        cin >> n;
        deepest = 0;
        int f = steps(n, 1);
        out += to_string(f) + " " + to_string(deepest) + "\n";
    }
    cout << out;
    return 0;
}
