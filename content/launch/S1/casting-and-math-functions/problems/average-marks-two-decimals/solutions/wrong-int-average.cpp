#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int a, b, c;
    cin >> a >> b >> c;
    double avg = (a + b + c) / 3;     // int / int: the cut happens before the value goes into the double box
    cout << fixed << setprecision(2) << avg << "\n";
    return 0;
}
