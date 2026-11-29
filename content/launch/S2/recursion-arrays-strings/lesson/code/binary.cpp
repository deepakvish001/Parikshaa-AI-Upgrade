#include <bits/stdc++.h>
using namespace std;

// Print n in base 2: first the bits of n / 2, then the last bit n % 2.
void printBinary(long long n) {
    if (n >= 2) printBinary(n / 2);
    cout << n % 2;
}

int main() {
    long long n;
    while (cin >> n) {
        cout << n << " = ";
        printBinary(n);
        cout << '\n';
    }
    return 0;
}
