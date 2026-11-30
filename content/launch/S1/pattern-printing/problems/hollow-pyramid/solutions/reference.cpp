#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                 // viz: read
    for (int i = 1; i <= n; i++) {
        int lead = n - i;
        int width = 2 * i - 1;                // viz: shape
        for (int s = 0; s < lead; s++) {
            cout << ' ';
        }
        for (int k = 1; k <= width; k++) {
            if (k == 1 || k == width || i == n) {
                cout << '*';
            } else {
                cout << ' ';
            }
        }
        cout << "\n";                         // viz: row
    }
    return 0;
}
