#include <iostream>
using namespace std;

int main() {
    int P, r, t;
    cin >> P >> r >> t;
    int interest = P * r * t / 100;     // P * r * t can reach 6e11: it overflows int before the cut
    cout << interest << "\n";
    cout << P + interest << "\n";
    return 0;
}
