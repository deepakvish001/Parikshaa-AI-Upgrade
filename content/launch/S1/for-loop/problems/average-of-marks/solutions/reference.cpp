#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                        // viz: read
    int total = 0;                                   // viz: start
    for (int i = 1; i <= n; i++) {
        int m;
        cin >> m;
        total += m;                                  // viz: add
    }
    double avg = (double) total / n;                 // viz: average
    cout << fixed << setprecision(2) << avg << "\n"; // viz: print
    return 0;
}
