#include <iostream>
using namespace std;

int main() {
    int t;
    cin >> t;
    long long rev = 0;            // made once, before all cases: case 2 starts from case 1's answer
    while (t--) {
        long long n;
        cin >> n;
        while (n > 0) {
            rev = rev * 10 + n % 10;
            n /= 10;
        }
        cout << rev << "\n";
    }
    return 0;
}
