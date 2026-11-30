#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, bl;
    cin >> r >> bl;                             // viz: read
    int overs = bl / 6;                         // viz: overs
    int extra = bl % 6;                         // viz: extra
    double rate = (double) r * 6 / bl;          // viz: rate
    cout << overs << "." << extra << "\n";
    cout << fixed << setprecision(2) << rate << "\n";   // viz: print
    return 0;
}
