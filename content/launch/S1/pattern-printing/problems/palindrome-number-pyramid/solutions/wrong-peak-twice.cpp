#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        for (int s = 0; s < n - i; s++) {
            cout << ' ';
        }
        for (int d = 1; d <= i; d++) {
            cout << d;
        }
        for (int d = i; d >= 1; d--) {        // starts the fall at i: the peak digit is printed twice (1221)
            cout << d;
        }
        cout << "\n";
    }
    return 0;
}
