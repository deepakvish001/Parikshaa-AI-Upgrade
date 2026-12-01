#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        for (int k = n; k > i; k--) {         // k > i instead of k >= i: every row stops at i + 1
            if (k < n) {
                cout << ' ';
            }
            cout << k;
        }
        cout << "\n";
    }
    return 0;
}
