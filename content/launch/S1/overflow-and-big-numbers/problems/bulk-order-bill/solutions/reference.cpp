#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long p, q, d;
    cin >> p >> q >> d;                         // viz: read
    long long bill = p * q;                     // viz: bill
    long long discount = bill * d / 100;        // viz: discount
    long long pay = bill - discount;            // viz: pay
    cout << pay << "\n";                        // viz: print
    return 0;
}
