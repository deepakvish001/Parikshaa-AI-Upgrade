#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;                           // viz: read
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            if (j > 1) {
                cout << " ";
            }
            cout << i * j;                   // viz: cell
        }
        cout << "\n";                        // viz: row
    }
    return 0;
}
