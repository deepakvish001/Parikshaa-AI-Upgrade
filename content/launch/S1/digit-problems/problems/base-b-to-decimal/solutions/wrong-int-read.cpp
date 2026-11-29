#include <iostream>
using namespace std;

int main() {
    int b, x;                   // int: an x with more than 10 digits does not fit, cin stops at 2147483647
    cin >> b >> x;
    long long value = 0;
    long long place = 1;
    while (x > 0) {
        long long d = x % 10;
        value = value + d * place;
        place = place * b;
        x = x / 10;
    }
    cout << value << "\n";
    return 0;
}
