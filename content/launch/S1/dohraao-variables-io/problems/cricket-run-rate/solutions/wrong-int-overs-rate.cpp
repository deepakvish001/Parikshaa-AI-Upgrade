#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int r, bl;
    cin >> r >> bl;
    cout << bl / 6 << "." << bl % 6 << "\n";
    double rate = (double) r / (bl / 6);     // divides by the full overs only (and by 0 when bl < 6)
    cout << fixed << setprecision(2) << rate << "\n";
    return 0;
}
