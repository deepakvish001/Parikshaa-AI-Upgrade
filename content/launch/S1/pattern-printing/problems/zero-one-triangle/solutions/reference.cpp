#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                 // viz: read-n
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            int d = ((i + j) % 2 == 0) ? 1 : 0;
            if (j > 1) {
                cout << ' ';
            }
            cout << d;
        }
        cout << "\n";                         // viz: row
    }
    return 0;
}
