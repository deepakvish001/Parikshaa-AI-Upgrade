#include <iostream>
using namespace std;

int main() {
    int r, c;
    cin >> r >> c;
    for (int i = 0; i < r; i++) {             // rows from 0, but columns from 1: the parity is shifted
        for (int j = 1; j <= c; j++) {
            if ((i + j) % 2 == 0) {
                cout << '#';
            } else {
                cout << '.';
            }
        }
        cout << "\n";
    }
    return 0;
}
