#include <iostream>
using namespace std;

int main() {
    int n;                          // int: a number above 2147483647 does not fit, cin stores 2147483647
    cin >> n;
    int p = 1;
    while (p <= n / 2) {
        p = p * 2;
    }
    while (p > 0) {
        int d = n / p;
        cout << d;
        n = n % p;
        p = p / 2;
    }
    cout << "\n";
    return 0;
}
