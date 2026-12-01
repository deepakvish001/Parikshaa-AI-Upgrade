#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                           // viz: read
    int ones = n % 10;                                  // viz: ones
    int tens = n / 10 % 10;                             // viz: tens
    int hundreds = n / 100;                             // viz: hundreds
    int rev = ones * 100 + tens * 10 + hundreds;        // viz: build
    cout << rev << "\n";                               // viz: print
    return 0;
}
