#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                                       // viz: read
    int a = n / 10000, b = n / 1000 % 10, c = n / 100 % 10, d = n / 10 % 10, e = n % 10;   // viz: split
    int total = a + b + c + d + e;                                  // viz: sum
    int rev = e * 10000 + d * 1000 + c * 100 + b * 10 + a;          // viz: build
    cout << total << "\n";
    cout << setw(5) << setfill('0') << rev << "\n";                 // viz: print
    return 0;
}
