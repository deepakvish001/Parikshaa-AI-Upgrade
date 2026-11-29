#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                 // viz: read
    for (int r = 0; r < n; r++) {
        long long v = 1;
        cout << v;                            // viz: start
        for (int k = 0; k < r; k++) {
            v = v * (r - k) / (k + 1);        // viz: next
            cout << ' ' << v;
        }
        cout << "\n";                         // viz: row
    }
    return 0;
}
