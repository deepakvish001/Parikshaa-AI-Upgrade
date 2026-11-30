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
        long long total = 0;                 // viz: reset
        for (int i = 0; i < n; i++) {
            long long x;
            cin >> x;
            total += x;                      // viz: add
        }
        cout << total << "\n";               // viz: print
    }
    return 0;
}
