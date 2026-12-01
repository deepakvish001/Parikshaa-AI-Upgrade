#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int o, t;
    cin >> o >> t;
    double pct = (double) (o / t) * 100;     // o / t is already cut to 0 (or 1) before the cast
    cout << fixed << setprecision(2) << pct << "\n";
    return 0;
}
