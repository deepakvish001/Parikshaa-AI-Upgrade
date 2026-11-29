#include <iostream>
using namespace std;

int main() {
    int r;   // "rupees are small": but r can be 10^12, which does not fit in int
    cin >> r;
    cout << 1LL * r * 100 << "\n";   // the multiply is 64-bit, but r was already broken when it was read
    return 0;
}
