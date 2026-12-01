#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int p, q, d;
    cin >> p >> q >> d;                     // viz: read
    int total = p * q;                      // viz: total
    int discount = total * d / 100;         // viz: discount
    int pay = total - discount;             // viz: pay
    cout << pay << "\n";                    // viz: print
    return 0;
}
