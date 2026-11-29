#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;                                // viz: read-t
    for (int tc = 1; tc <= t; tc++) {
        int n;
        cin >> n;                            // viz: read-n
        int best = 0;                        // viz: reset
        for (int i = 0; i < n; i++) {
            long long x;
            cin >> x;
            int s = 0;
            long long v = x;
            while (v > 0) {
                s += v % 10;
                v /= 10;
            }
            if (s > best) {                  // viz: digits
                best = s;                    // viz: better
            }
        }
        cout << best << "\n";                // viz: print
    }
    return 0;
}
