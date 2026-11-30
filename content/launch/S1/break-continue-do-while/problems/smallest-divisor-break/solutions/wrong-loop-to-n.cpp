#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    long long d = 2;
    while (d <= n) {             // no square-root stop: a big prime needs about n rounds
        if (n % d == 0) {
            break;
        }
        d++;
    }
    cout << d << "\n";
    return 0;
}
