#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                 // viz: read
    for (int i = 1; i <= n; i++) {
        for (int s = 0; s < n - i; s++) {
            cout << ' ';
        }
        for (int d = 1; d <= i; d++) {
            cout << d;                        // viz: up
        }
        for (int d = i - 1; d >= 1; d--) {
            cout << d;                        // viz: down
        }
        cout << "\n";                         // viz: row
    }
    return 0;
}
