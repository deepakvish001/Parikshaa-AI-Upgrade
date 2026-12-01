#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;                                 // viz: read-t
    while (t--) {
        long long n;
        cin >> n;                             // viz: read-n
        long long rev = 0;                    // fresh for every case; can reach 18 digits
        while (n > 0) {
            rev = rev * 10 + n % 10;          // viz: digit
            n /= 10;
        }
        cout << rev << "\n";                  // viz: answer
    }
    return 0;
}
