#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        for (int s = 1; s <= n - i + 1; s++) {   // n - i + 1 spaces: the whole pyramid moves 1 place right
            cout << ' ';
        }
        for (int t = 1; t <= 2 * i - 1; t++) {
            cout << '*';
        }
        cout << "\n";
    }
    return 0;
}
