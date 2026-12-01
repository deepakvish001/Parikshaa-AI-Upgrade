#include <iostream>
using namespace std;

int main() {
    int n = 0;                  // int: a number above 2147483647 does not fit, cin stores 2147483647
    cin >> n;
    int total = 0;
    while (n > 0) {
        total = total + n % 10;
        n = n / 10;
    }
    cout << total << "\n";
    return 0;
}
