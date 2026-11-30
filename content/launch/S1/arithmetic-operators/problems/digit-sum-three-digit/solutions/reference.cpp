#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                   // viz: read
    int hundreds = n / 100;                     // viz: hundreds
    int tens = n / 10 % 10;                     // viz: tens
    int ones = n % 10;                          // viz: ones
    int total = hundreds + tens + ones;         // viz: add
    cout << total << "\n";                     // viz: print
    return 0;
}
