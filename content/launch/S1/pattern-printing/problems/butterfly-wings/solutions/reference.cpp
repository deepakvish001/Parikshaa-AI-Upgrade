#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                 // viz: read-n
    for (int r = 1; r <= 2 * n; r++) {
        int i;
        if (r <= n) {
            i = r;
        } else {
            i = 2 * n + 1 - r;                // viz: mirror
        }
        int gap = 2 * (n - i);                // viz: gap
        string row = "";
        for (int j = 0; j < i; j++) row += '*';
        for (int j = 0; j < gap; j++) row += ' ';
        for (int j = 0; j < i; j++) row += '*';
        cout << row << "\n";                  // viz: row
    }
    return 0;
}
