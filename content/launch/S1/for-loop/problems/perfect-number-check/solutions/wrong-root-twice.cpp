#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    long long total = 0;
    for (long long i = 1; i * i <= n; i++) {
        if (n % i == 0) {
            total += i;
            total += n / i;          // adds the partner even when it is i itself
        }
    }
    total -= n;
    cout << (total == n ? "PERFECT" : "NOT PERFECT") << "\n";
    return 0;
}
