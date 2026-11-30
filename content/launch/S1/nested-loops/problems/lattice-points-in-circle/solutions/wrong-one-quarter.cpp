#include <iostream>
using namespace std;

int main() {
    int r;
    cin >> r;
    int count = 0;
    for (int x = 0; x <= r; x++) {          // from 0 only: just the top-right quarter of the field
        for (int y = 0; y <= r; y++) {
            if (x * x + y * y <= r * r) {
                count++;
            }
        }
    }
    cout << count << "\n";
    return 0;
}
