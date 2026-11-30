#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;                                // viz: read-t
    for (int tc = 1; tc <= t; tc++) {
        int n, p;
        cin >> n >> p;                       // viz: read-case
        int passed = 0;                      // viz: reset
        for (int i = 0; i < n; i++) {
            int x;
            cin >> x;
            if (x >= p) {
                passed++;                    // viz: count
            }
        }
        cout << passed << "\n";              // viz: print
    }
    return 0;
}
