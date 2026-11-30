#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            int k = min(min(i, j), min(n - i, n - j));   // n - i instead of n + 1 - i: the last row and column get 0
            if (j > 1) cout << ' ';
            cout << k;
        }
        cout << "\n";
    }
    return 0;
}
