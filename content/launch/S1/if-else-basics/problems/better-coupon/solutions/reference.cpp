#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int p, x, y;
    cin >> p >> x >> y;                     // viz: read
    int priceA = p - x;                     // viz: price-a
    int priceB = p - p * y / 100;           // viz: price-b
    if (priceB < priceA) {
        cout << "B" << "\n";
        cout << priceB << "\n";
    } else {
        cout << "A" << "\n";                // viz: pick
        cout << priceA << "\n";             // viz: print
    }
    return 0;
}
