#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        for (int s = 1; s <= n - i; s++) {
            cout << ' ';
        }
        for (int d = 1; d <= i; d++) {   // counts up: row 3 shows 123 instead of 321
            cout << d;
        }
        cout << "\n";
    }
    return 0;
}
