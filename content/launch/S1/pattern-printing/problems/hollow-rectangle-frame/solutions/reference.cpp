#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;                            // viz: read
    for (int i = 1; i <= r; i++) {
        for (int j = 1; j <= c; j++) {
            if (i == 1 || i == r || j == 1 || j == c) {
                cout << '*';
            } else {
                cout << ' ';
            }
        }
        cout << "\n";                         // viz: row
    }
    return 0;
}
