#include <iostream>
using namespace std;

int main() {
    int x, lo, hi;
    cin >> x >> lo >> hi;
    if (lo <= x <= hi) {            // C++ reads (lo <= x) <= hi: a 0 or 1 compared with hi
        cout << "INSIDE\n";
    } else {
        cout << "OUTSIDE\n";
    }
    return 0;
}
