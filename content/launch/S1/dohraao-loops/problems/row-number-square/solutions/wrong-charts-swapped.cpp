#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            cout << i;            // prints the row number first: this is chart 2, not chart 1
            if (j < n) cout << " ";
        }
        cout << "\n";
    }
    cout << "\n";
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            cout << j;            // and chart 1 comes second
            if (j < n) cout << " ";
        }
        cout << "\n";
    }
    return 0;
}
