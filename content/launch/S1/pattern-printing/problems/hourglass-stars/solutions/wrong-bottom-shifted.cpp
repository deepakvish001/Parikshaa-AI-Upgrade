#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        for (int s = 0; s < i - 1; s++) {
            cout << ' ';
        }
        for (int k = 0; k < 2 * (n - i) + 1; k++) {
            cout << '*';
        }
        cout << "\n";
    }
    for (int i = 2; i <= n; i++) {
        for (int s = 0; s <= n - i; s++) {    // <= instead of <: n - i + 1 spaces, the bottom half sits one column right
            cout << ' ';
        }
        for (int k = 0; k < 2 * i - 1; k++) {
            cout << '*';
        }
        cout << "\n";
    }
    return 0;
}
