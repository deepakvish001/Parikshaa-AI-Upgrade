#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;                                 // viz: read-t
    for (int tc = 1; tc <= t; tc++) {
        int n;
        cin >> n;                             // viz: read-n
        if (tc > 1) {
            cout << "\n";                     // viz: gap
        }
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) {
                cout << '*';
            }
            cout << "\n";                     // viz: row
        }
    }
    return 0;
}
