#include <iostream>
using namespace std;

int main() {
    int n;                          // int: a number above 2147483647 does not fit, cin stores 2147483647
    cin >> n;
    int even = 0, odd = 0;
    if (n == 0) {
        even = 1;
    }
    while (n > 0) {
        int d = n % 10;
        if (d % 2 == 0) {
            even++;
        } else {
            odd++;
        }
        n = n / 10;
    }
    cout << even << " " << odd << "\n";
    return 0;
}
