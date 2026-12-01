#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                 // viz: read-n
    for (int i = 1; i <= n; i++) {
        string row = "";
        for (int j = 1; j <= n; j++) {
            int k = min(min(i, j), min(n + 1 - i, n + 1 - j));   // viz: ring
            if (j > 1) row += ' ';
            row += to_string(k);
        }
        cout << row << "\n";                  // viz: row
    }
    return 0;
}
