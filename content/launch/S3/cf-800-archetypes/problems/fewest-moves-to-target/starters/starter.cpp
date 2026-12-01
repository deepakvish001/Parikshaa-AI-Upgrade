#include <bits/stdc++.h>
using namespace std;

// a and b fit in an int; think about what b - a needs.
long long solve(long long a, long long b) {
    // TODO: the fewest presses (UP: + any positive odd number, DOWN: - 2) from a to b
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long a, b;
        cin >> a >> b;
        out += to_string(solve(a, b)) + "\n";
    }
    cout << out;
    return 0;
}
