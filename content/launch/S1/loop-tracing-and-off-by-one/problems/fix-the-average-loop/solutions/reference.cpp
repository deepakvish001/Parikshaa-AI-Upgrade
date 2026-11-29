#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                       // viz: read
    int total = 0;
    for (int i = 1; i <= n; i++) {                  // fix 1: <= n, so all n marks are read
        int mark;
        cin >> mark;
        total += mark;                              // viz: add
    }
    double average = (double) total / n;            // viz: average
    cout << fixed << setprecision(2) << average << "\n";   // viz: show
    return 0;
}
