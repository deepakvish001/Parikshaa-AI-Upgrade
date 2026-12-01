#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long x;
    cin >> x;                                         // viz: read
    long long start, base, rate;
    if (x > 1000000) {                                // viz: ladder
        start = 1000000; base = 50000; rate = 20;     // slab 4: slabs 2 and 3 are full below it
    } else if (x > 700000) {
        start = 700000; base = 20000; rate = 10;      // slab 3: slab 2 is full below it
    } else if (x > 300000) {
        start = 300000; base = 0; rate = 5;           // slab 2
    } else {
        start = 0; base = 0; rate = 0;                // slab 1 is free
    }
    long long tax = base + (x - start) * rate / 100;  // viz: tax
    cout << tax << "\n";                              // viz: print
    return 0;
}
