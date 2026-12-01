#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        // A move swaps an even and an odd neighbour, so each kind keeps its order forever.
        // We only need the last even and the last odd value seen so far.
        long long lastEven = 0, lastOdd = 0;
        bool evOk = true, odOk = true;
        for (int i = 0; i < n; i++) {
            long long x;
            cin >> x;
            if (x % 2 == 0) {
                if (x < lastEven) evOk = false;
                lastEven = x;
            } else {
                if (x < lastOdd) odOk = false;
                lastOdd = x;
            }
        }
        bool ok = evOk && odOk;                                                // viz: split
        out += ok ? "YES\n" : "NO\n";                                          // viz: answer
    }
    cout << out;
    return 0;
}
