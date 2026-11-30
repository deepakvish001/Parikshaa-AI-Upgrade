#include <iostream>
using namespace std;

int main() {
    long long p, q, d;
    cin >> p >> q >> d;   // price, quantity and discount percent are already read (long long: p * q can pass 2^31 - 1)

    // yahan likho: bill = p * q, discount = bill * d / 100 (rounded down), print bill - discount

    return 0;
}
