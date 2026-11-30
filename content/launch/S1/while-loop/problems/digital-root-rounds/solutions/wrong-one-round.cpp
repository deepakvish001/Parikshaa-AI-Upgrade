#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    int rounds = 0;
    if (n >= 10) {          // if instead of while: only 1 digit sum is ever done
        long long s = 0;
        while (n > 0) {
            s = s + n % 10;
            n = n / 10;
        }
        n = s;
        rounds++;
    }
    cout << rounds << " " << n << "\n";
    return 0;
}
