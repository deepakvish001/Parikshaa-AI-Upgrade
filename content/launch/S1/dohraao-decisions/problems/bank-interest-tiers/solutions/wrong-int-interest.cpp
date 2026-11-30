#include <iostream>
using namespace std;

int main() {
    long long p;
    cin >> p;
    int rate;
    if (p >= 1000000) {
        rate = 5;
    } else if (p >= 100000) {
        rate = 4;
    } else {
        rate = 3;
    }
    int interest = p * rate / 100;   // the answer can be 5 * 10^10, too big for an int
    cout << interest << "\n";
    return 0;
}
