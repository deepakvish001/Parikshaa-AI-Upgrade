#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;                // up to 10^18: needs 64 bits
    int d;
    cin >> n >> d;              // viz: read
    int count = 0;
    if (n == 0 && d == 0) {
        count = 1;              // 0 is written as one digit 0, but the loop below would not run for it
    }
    while (n > 0) {
        int last = n % 10;      // viz: digit
        if (last == d) {
            count++;            // viz: match
        }
        n = n / 10;             // viz: cut
    }
    cout << count << "\n";      // viz: print
    return 0;
}
