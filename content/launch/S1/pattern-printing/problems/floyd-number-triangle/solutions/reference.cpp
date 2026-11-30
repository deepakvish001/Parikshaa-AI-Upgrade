#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                 // viz: read-n
    int k = 1;                                // viz: start
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            if (j > 1) {
                cout << ' ';
            }
            cout << k;
            k++;
        }
        cout << "\n";                         // viz: row
    }
    return 0;
}
