#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m1, m2, m3, m4, m5;
    cin >> m1 >> m2 >> m3 >> m4 >> m5;                       // viz: read
    int total = m1 + m2 + m3 + m4 + m5;                      // viz: total
    double avg = total / 5.0;                                // viz: avg
    cout << total << "\n";
    cout << fixed << setprecision(2) << avg << "\n";         // viz: print
    return 0;
}
