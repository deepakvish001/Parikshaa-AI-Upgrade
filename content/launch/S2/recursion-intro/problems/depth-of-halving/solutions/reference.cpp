#include <bits/stdc++.h>
using namespace std;

int deepest = 0;  // the frame number of the deepest call, set by the base case

// level is the number of this frame on the stack: the first call is frame 1.
int steps(long long n, int level) {
    // Base case: n is 1, no steps left. This is always the deepest frame of the chain.
    if (n == 1) {
        deepest = level;
        return 0;  // viz: base
    }
    // Leap of faith: the call on the next number returns its own steps. This step adds 1.
    int rest;
    if (n % 2 == 0) {
        rest = steps(n / 2, level + 1);  // viz: half
    } else {
        rest = steps(n - 1, level + 1);  // viz: minus
    }
    return 1 + rest;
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
