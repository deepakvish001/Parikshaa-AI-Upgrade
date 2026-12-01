#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b, c;
    cin >> a >> b >> c;                                 // viz: read
    int total = a + b + c;                              // viz: sum
    double avg = total / 3.0;                           // viz: average
    cout << fixed << setprecision(2) << avg << "\n";   // viz: print
    return 0;
}
