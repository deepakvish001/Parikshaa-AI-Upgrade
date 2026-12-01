#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        int width = 2 * i - 1;
        for (int s = 0; s < n - i; s++) {
            cout << ' ';
        }
        for (int k = 1; k <= width; k++) {
            if (k == 1 || k == width) {     // forgets "|| i == n": the base is hollow too
                cout << '*';
            } else {
                cout << ' ';
            }
        }
        cout << "\n";
    }
    return 0;
}
