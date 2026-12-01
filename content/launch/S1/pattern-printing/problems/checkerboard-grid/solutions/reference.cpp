#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;                            // viz: read
    for (int i = 1; i <= r; i++) {
        for (int j = 1; j <= c; j++) {
            int s = i + j;                    // viz: cell
            if (s % 2 == 0) {
                cout << '#';
            } else {
                cout << '.';
            }
        }
        cout << "\n";                         // viz: row
    }
    return 0;
}
