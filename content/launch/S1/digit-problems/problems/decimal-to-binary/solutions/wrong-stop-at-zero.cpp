#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    long long p = 1;
    while (p <= n / 2) {
        p = p * 2;
    }
    while (n > 0) {                 // wrong: stops when n is used up, not when every place is printed,
        long long d = n / p;        // so the zeros at the end are lost (64 prints 1) and 0 prints nothing
        cout << d;
        n = n % p;
        p = p / 2;
    }
    cout << "\n";
    return 0;
}
