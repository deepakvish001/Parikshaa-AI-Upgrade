#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int m1, m2, m3, m4, m5;
    cin >> m1 >> m2 >> m3 >> m4 >> m5;
    int total = m1 + m2 + m3 + m4 + m5;
    double avg = total / 5;     // int / int: the decimals are cut before the value goes into the double
    cout << total << "\n";
    cout << fixed << setprecision(2) << avg << "\n";
    return 0;
}
