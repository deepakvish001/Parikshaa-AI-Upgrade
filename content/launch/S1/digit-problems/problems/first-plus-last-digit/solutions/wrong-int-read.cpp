#include <iostream>
using namespace std;

int main() {
    int n;                      // int: a number above 2147483647 does not fit, cin stops at 2147483647
    cin >> n;
    int last = n % 10;
    while (n >= 10) {
        n = n / 10;
    }
    cout << n + last << "\n";
    return 0;
}
