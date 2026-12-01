#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                 // viz: read-n
    for (int i = 1; i <= n; i++) {
        for (int k = n; k >= i; k--) {
            if (k < n) {
                cout << ' ';
            }
            cout << k;
        }
        cout << "\n";                         // viz: row
    }
    return 0;
}
