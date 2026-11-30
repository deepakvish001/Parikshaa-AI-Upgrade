#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        int k = 1;                    // the counter starts again in every row: row i prints 1 to i
        for (int j = 1; j <= i; j++) {
            if (j > 1) {
                cout << ' ';
            }
            cout << k;
            k++;
        }
        cout << "\n";
    }
    return 0;
}
