#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    long long last = n % 10;
    while (n > 0) {             // runs one round too many: n ends at 0, not at the first digit
        n = n / 10;
    }
    long long first = n;        // always 0
    cout << first + last << "\n";
    return 0;
}
