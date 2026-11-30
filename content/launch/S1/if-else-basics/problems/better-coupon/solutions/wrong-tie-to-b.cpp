#include <iostream>
using namespace std;

int main() {
    int p, x, y;
    cin >> p >> x >> y;
    int priceA = p - x;
    int priceB = p - p * y / 100;
    if (priceB <= priceA) {          // <= sends a tie to B, but a tie must go to A
        cout << "B" << "\n";
        cout << priceB << "\n";
    } else {
        cout << "A" << "\n";
        cout << priceA << "\n";
    }
    return 0;
}
