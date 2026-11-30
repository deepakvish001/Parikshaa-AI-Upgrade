#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r;
    cin >> r;                                        // viz: read
    int count = 0;
    for (int x = -r; x <= r; x++) {
        int row = 0;
        for (int y = -r; y <= r; y++) {
            if (x * x + y * y <= r * r) {
                row++;
            }
        }
        count += row;                                // viz: row
    }
    cout << count << "\n";                          // viz: print
    return 0;
}
