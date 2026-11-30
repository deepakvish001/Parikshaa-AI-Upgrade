#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long P, r, t;
    cin >> P >> r >> t;                         // viz: read
    long long big = P * r * t;                  // viz: product
    long long interest = big / 100;             // viz: cut
    long long total = P + interest;             // viz: total
    cout << interest << "\n";
    cout << total << "\n";                      // viz: print
    return 0;
}
