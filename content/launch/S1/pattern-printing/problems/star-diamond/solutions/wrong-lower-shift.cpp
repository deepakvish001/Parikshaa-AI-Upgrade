#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;        
    for (int i = 1; i <= n; i++) {
        for (int s = 0; s < n - i; s++) {
            cout << ' ';
        }
        for (int s = 0; s < 2 * i - 1; s++) {
            cout << '*';
        }
        cout << "\n";
    }
    for (int i = n - 1; i >= 1; i--) {
        for (int s = 0; s <= n - i; s++) {   // <= gives n - i + 1 spaces: the bottom half slides 1 place right
            cout << ' ';
        }
        for (int s = 0; s < 2 * i - 1; s++) {
            cout << '*';
        }
        cout << "\n";
    }
    return 0;
}
