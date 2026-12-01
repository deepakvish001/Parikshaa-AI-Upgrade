#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;   // the bill number is already read (64-bit: it can be 10^18)

    // yahan likho: add up only the even digits of n (0, 2, 4, 6, 8) with a while loop: n % 10 gives the last digit, n / 10 drops it; print the sum

    return 0;
}
