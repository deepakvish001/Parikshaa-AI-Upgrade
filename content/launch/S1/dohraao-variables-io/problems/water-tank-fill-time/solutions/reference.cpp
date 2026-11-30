#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long C, a, b;
    cin >> C >> a >> b;                                 // viz: read
    long long net = a - b;                              // viz: net
    long long T = (C + net - 1) / net;                  // viz: ceil
    long long h = T / 60, mm = T % 60;                  // viz: split
    cout << T << "\n";
    cout << h << ":" << setw(2) << setfill('0') << mm << "\n";   // viz: print
    return 0;
}
