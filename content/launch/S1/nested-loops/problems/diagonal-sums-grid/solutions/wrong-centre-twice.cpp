#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int total = 0;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            if (i == j) {
                total += (i * j) % 10;
            }
            if (i + j == n + 1) {            // a second if, not ||: the centre tile is added 2 times
                total += (i * j) % 10;
            }
        }
    }
    cout << total << "\n";
    return 0;
}
