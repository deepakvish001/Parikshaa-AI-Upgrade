#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                 // viz: read
    for (int i = 1; i <= n; i++) {
        int lead = i - 1;
        int stars = 2 * (n - i) + 1;          // viz: top
        for (int s = 0; s < lead; s++) {
            cout << ' ';
        }
        for (int k = 0; k < stars; k++) {
            cout << '*';
        }
        cout << "\n";                         // viz: print-top
    }
    for (int i = 2; i <= n; i++) {
        int lead = n - i;
        int stars = 2 * i - 1;                // viz: bottom
        for (int s = 0; s < lead; s++) {
            cout << ' ';
        }
        for (int k = 0; k < stars; k++) {
            cout << '*';
        }
        cout << "\n";                         // viz: print-bottom
    }
    return 0;
}
