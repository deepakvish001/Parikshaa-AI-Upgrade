#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int o, t;
    cin >> o >> t;                                  // viz: read
    double scaled = (double) o * 100;               // viz: scale
    double pct = scaled / t;                        // viz: divide
    cout << fixed << setprecision(2) << pct << "\n";   // viz: print
    return 0;
}
