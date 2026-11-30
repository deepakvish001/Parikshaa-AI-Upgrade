#include <iostream>
using namespace std;

int main() {
    int n;                      // int: a number above 2147483647 does not fit, cin stops at 2147483647
    cin >> n;
    int count = 0;
    if (n == 0) {
        count = 1;
    }
    while (n > 0) {
        n = n / 10;
        count++;
    }
    cout << count << "\n";
    return 0;
}
