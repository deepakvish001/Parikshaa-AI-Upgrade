#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    long long p = 1;
    while (p * 16 <= n) p = p * 16;
    while (p > 0) {
        long long d = n / p;
        cout << d;                      // prints 15 instead of F: 250 shows as 1510
        n = n % p;
        p = p / 16;
    }
    cout << "\n";
    return 0;
}
