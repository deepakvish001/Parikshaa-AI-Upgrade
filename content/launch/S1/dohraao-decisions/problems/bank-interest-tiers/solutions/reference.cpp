#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long p;
    cin >> p;                                            // viz: read
    int rate;
    if (p >= 1000000) {                                  // viz: tier
        rate = 5;
    } else if (p >= 100000) {
        rate = 4;
    } else {
        rate = 3;
    }
    long long interest = p * rate / 100;                 // viz: interest
    cout << interest << "\n";                            // viz: print
    return 0;
}
