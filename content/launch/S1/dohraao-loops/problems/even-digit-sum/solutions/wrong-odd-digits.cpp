#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    long long total = 0;
    while (n > 0) {
        long long d = n % 10;
        if (d % 2 == 1) {         // the test is turned around: this adds the ODD digits
            total += d;
        }
        n /= 10;
    }
    cout << total << "\n";
    return 0;
}
