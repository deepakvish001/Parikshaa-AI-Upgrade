#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j < n; j++) {   // < n with a start of 1 runs only n - 1 times: one column short
            cout << j << " ";
        }
        cout << "\n";
    }
    cout << "\n";
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j < n; j++) {
            cout << i << " ";
        }
        cout << "\n";
    }
    return 0;
}
