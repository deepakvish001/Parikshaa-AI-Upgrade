#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                 // viz: read-n
    for (int r = 1; r <= 2 * n - 1; r++) {
        int i;
        if (r <= n) {
            i = r;
        } else {
            i = 2 * n - r;                    // viz: mirror
        }
        string row = "";
        for (int j = 0; j < n - i; j++) row += ' ';
        row += '*';
        if (i > 1) {
            for (int j = 0; j < 2 * i - 3; j++) row += ' ';
            row += '*';                       // viz: right-edge
        }
        cout << row << "\n";                  // viz: row
    }
    return 0;
}
