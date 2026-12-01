#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                        // viz: read
    int total = 0;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            if (i == j || i + j == n + 1) {
                total += (i * j) % 10;               // viz: tile
            }
        }
    }
    cout << total << "\n";                          // viz: print
    return 0;
}
