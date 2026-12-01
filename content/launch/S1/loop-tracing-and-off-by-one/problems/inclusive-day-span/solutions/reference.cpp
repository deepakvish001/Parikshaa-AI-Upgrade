#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int d1, d2;
    cin >> d1 >> d2;                            // viz: read
    int count = 0;
    if (d2 >= d1) {
        for (int d = d1; d <= d2; d++) {        // both ends included
            count++;                            // viz: tick
        }
    } else {
        for (int d = d1; d <= 365; d++) {       // d1 up to the last day of the year
            count++;
        }
        for (int d = 1; d <= d2; d++) {         // then day 1 up to d2
            count++;
        }
    }
    cout << count << "\n";                      // viz: show
    return 0;
}
