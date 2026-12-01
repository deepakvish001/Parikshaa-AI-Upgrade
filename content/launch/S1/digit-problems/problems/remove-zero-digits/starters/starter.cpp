#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;   // the serial number is already read (64-bit: it can be 10^18)

    // yahan likho: take the digits from the right with n % 10 and n / 10; skip every 0; put each other digit at its place value (1, 10, 100, ...); print the new number

    return 0;
}
