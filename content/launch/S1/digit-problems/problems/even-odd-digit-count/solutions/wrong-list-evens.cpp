#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    int even = 0, odd = 0;
    if (n == 0) {
        even = 1;
    }
    while (n > 0) {
        long long d = n % 10;
        if (d == 2 || d == 4 || d == 6 || d == 8) {   // wrong: forgets that the digit 0 is even too
            even++;
        } else {
            odd++;                                     // so every 0 digit lands here
        }
        n = n / 10;
    }
    cout << even << " " << odd << "\n";
    return 0;
}
