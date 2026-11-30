#include <iostream>
using namespace std;

int main() {
    int n = 0, d = 0;           // int: a number above 2147483647 does not fit, cin stores 2147483647 and stops reading
    cin >> n >> d;
    int count = 0;
    if (n == 0 && d == 0) {
        count = 1;
    }
    while (n > 0) {
        if (n % 10 == d) {
            count++;
        }
        n = n / 10;
    }
    cout << count << "\n";
    return 0;
}
