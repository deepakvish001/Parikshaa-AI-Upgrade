#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;                // up to 10^18: needs 64 bits
    cin >> n;                   // viz: read
    int count = 0;
    if (n == 0) {
        count = 1;              // 0 is written with 1 digit, but the loop below would not run for it
    }
    while (n > 0) {
        n = n / 10;             // viz: cut
        count++;                // viz: count
    }
    cout << count << "\n";      // viz: print
    return 0;
}
