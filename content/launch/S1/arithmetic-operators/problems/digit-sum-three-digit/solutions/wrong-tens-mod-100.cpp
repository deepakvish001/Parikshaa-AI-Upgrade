#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int hundreds = n / 100;
    int tens = n % 100;          // keeps the last 2 digits (72), forgets to divide by 10
    int ones = n % 10;
    cout << hundreds + tens + ones << "\n";
    return 0;
}
