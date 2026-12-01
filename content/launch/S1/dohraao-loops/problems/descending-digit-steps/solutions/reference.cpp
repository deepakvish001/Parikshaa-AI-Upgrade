#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;                                 // viz: read-n
    for (int i = 1; i <= n; i++) {
        for (int s = 1; s <= n - i; s++) {
            cout << ' ';                      // viz: space
        }
        for (int d = i; d >= 1; d--) {
            cout << d;
        }
        cout << "\n";                         // viz: row
    }
    return 0;
}
