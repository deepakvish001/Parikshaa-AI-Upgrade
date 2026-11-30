#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;                                // viz: read
    for (int i = 1; i <= n; i++) {           // chart 1: every row is 1 2 ... n
        for (int j = 1; j <= n; j++) {
            cout << j;
            if (j < n) cout << " ";
        }
        cout << "\n";                        // viz: row1
    }
    cout << "\n";                            // viz: blank
    for (int i = 1; i <= n; i++) {           // chart 2: row i is i, n times
        for (int j = 1; j <= n; j++) {
            cout << i;
            if (j < n) cout << " ";
        }
        cout << "\n";                        // viz: row2
    }
    return 0;
}
