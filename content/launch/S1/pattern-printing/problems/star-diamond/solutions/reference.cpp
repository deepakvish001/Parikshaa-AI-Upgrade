#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                 // viz: read-n
    for (int i = 1; i <= n; i++) {
        for (int s = 0; s < n - i; s++) {
            cout << ' ';
        }
        for (int s = 0; s < 2 * i - 1; s++) {
            cout << '*';
        }
        cout << "\n";                         // viz: top
    }
    for (int i = n - 1; i >= 1; i--) {
        for (int s = 0; s < n - i; s++) {
            cout << ' ';
        }
        for (int s = 0; s < 2 * i - 1; s++) {
            cout << '*';
        }
        cout << "\n";                         // viz: bottom
    }
    return 0;
}
