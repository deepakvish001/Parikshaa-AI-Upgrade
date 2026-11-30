#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    long long p = 1;
    while (p <= n) {                // goes one place too far on purpose ...
        p = p * 8;
    }
    p = p / 8;                      // ... and steps back; but for n = 0, p goes from 1 to 0 here
    while (p > 0) {                 // so for n = 0 this loop never runs and nothing is printed
        long long d = n / p;
        cout << d;
        n = n % p;
        p = p / 8;
    }
    cout << "\n";
    return 0;
}
