#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    long long total = 0;
    while (n > 9) {               // stops one digit early: the first (leftmost) digit is never looked at
        long long d = n % 10;
        if (d % 2 == 0) {
            total += d;
        }
        n /= 10;
    }
    cout << total << "\n";
    return 0;
}
