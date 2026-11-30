#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;                                // viz: read-t
    for (int tc = 1; tc <= t; tc++) {
        long long l, w;
        cin >> l >> w;                       // viz: read-case
        long long area = l * w;              // viz: multiply
        cout << area << "\n";                // viz: print
    }
    return 0;
}
