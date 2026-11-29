#include <iostream>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    for (int i = 1; i <= n; i++) {
        for (int j = 0; j < m; j++) {     // starts at 0: every row begins with i * 0 = 0
            if (j > 0) {
                cout << " ";
            }
            cout << i * j;
        }
        cout << "\n";
    }
    return 0;
}
