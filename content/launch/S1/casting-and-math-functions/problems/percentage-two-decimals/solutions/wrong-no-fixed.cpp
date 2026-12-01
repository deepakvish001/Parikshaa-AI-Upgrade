#include <iostream>
using namespace std;

int main() {
    int o, t;
    cin >> o >> t;
    double pct = (double) o * 100 / t;
    cout << pct << "\n";     // no fixed format: prints 90.1667 or 72 instead of 90.17 or 72.00
    return 0;
}
