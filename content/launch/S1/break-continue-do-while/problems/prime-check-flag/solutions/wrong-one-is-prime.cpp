#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    bool isPrime = true;         // no special case for 1: the loop never runs, so 1 stays "prime"
    for (long long d = 2; d * d <= n; d++) {
        if (n % d == 0) {
            isPrime = false;
            break;
        }
    }
    if (isPrime) {
        cout << "PRIME\n";
    } else {
        cout << "NOT PRIME\n";
    }
    return 0;
}
