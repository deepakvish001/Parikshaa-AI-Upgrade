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
        int pos = 0;                         // viz: reset
        for (int i = 1; i <= n; i++) {
            int x;
            cin >> x;                        // viz: read
            if (pos == 0 && x > 1000) {
                pos = i;                     // viz: found
            }
        }
        cout << pos << "\n";                 // viz: print
    }
    return 0;
}
