#include <iostream>
using namespace std;

int main() {
    int p, q, d;
    cin >> p >> q >> d;
    long long bill = p * q;   // the box is 64-bit, but p * q is multiplied in int first and wraps
    long long discount = bill * d / 100;
    cout << bill - discount << "\n";
    return 0;
}
