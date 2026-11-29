#include <iostream>
using namespace std;

int main() {
    int n = 0;                  // int: a number above 2147483647 does not fit, cin stores 2147483647
    cin >> n;
    int largest = 0;
    int smallest = 9;
    if (n == 0) {
        smallest = 0;
    }
    while (n > 0) {
        int d = n % 10;
        if (d > largest) {
            largest = d;
        }
        if (d < smallest) {
            smallest = d;
        }
        n = n / 10;
    }
    cout << largest << " " << smallest << "\n";
    return 0;
}
