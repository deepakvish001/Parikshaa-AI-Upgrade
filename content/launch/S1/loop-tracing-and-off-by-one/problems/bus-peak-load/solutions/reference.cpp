#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                   // viz: read
    long long onBoard = 0;
    long long best = 0;                         // the bus starts empty
    for (int i = 1; i <= n; i++) {
        long long a, b;
        cin >> a >> b;
        onBoard = onBoard - a;                  // viz: off
        onBoard = onBoard + b;                  // viz: on
        if (onBoard > best) {                   // check only after the boarding
            best = onBoard;                     // viz: best
        }
    }
    cout << best << "\n";                       // viz: show
    return 0;
}
