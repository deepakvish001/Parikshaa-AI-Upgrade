#include <bits/stdc++.h>
using namespace std;

// Return the fewest moves so that a OR b becomes c.
int minFlips(int a, int b, int c) {
    int flips = 0;
    while (a || b || c) {
        int x = a & 1, y = b & 1, z = c & 1;
        int cost = z ? 1 - (x | y) : x + y;
        flips += cost;  // viz: bit
        a >>= 1;
        b >>= 1;
        c >>= 1;
    }
    return flips;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int a, b, c;
        cin >> a >> b >> c;
        cout << minFlips(a, b, c) << '\n';
    }
    return 0;
}
