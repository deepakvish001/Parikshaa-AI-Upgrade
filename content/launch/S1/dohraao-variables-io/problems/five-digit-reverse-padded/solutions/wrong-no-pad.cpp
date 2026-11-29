#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int a = n / 10000, b = n / 1000 % 10, c = n / 100 % 10, d = n / 10 % 10, e = n % 10;
    int rev = e * 10000 + d * 1000 + c * 100 + b * 10 + a;
    cout << a + b + c + d + e << "\n";
    cout << rev << "\n";     // no width: 12000 prints 21, the 3 leading zeros are lost
    return 0;
}
