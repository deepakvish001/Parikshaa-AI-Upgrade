#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    int count = 0;
    for (long long i = 1; i * i <= n; i++) {
        if (n % i == 0) {
            count += 2;          // counts i and n / i, even when they are the same number
        }
    }
    cout << count << "\n";
    return 0;
}
