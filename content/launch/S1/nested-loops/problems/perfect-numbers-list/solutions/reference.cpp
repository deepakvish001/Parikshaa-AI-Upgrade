#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                        // viz: read
    int count = 0;
    for (int x = 2; x <= n; x++) {
        int total = 1;
        for (int d = 2; d * d <= x; d++) {
            if (x % d == 0) {
                total += d;
                if (d != x / d) {
                    total += x / d;
                }
            }
        }
        if (total == x) {
            if (count > 0) {
                cout << " ";
            }
            cout << x;                               // viz: found
            count++;
        }
    }
    if (count == 0) {                                // viz: done
        cout << "NONE";
    }
    cout << "\n";
    return 0;
}
