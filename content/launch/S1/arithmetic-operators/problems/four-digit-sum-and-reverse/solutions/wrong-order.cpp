#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int d1 = n / 1000, d2 = n / 100 % 10, d3 = n / 10 % 10, d4 = n % 10;
    int s = d1 + d2 + d3 + d4;
    int rev = d4 * 1000 + d3 * 100 + d2 * 10 + d1;
    cout << rev << " " << s << "\n";   // the reverse is printed first
    return 0;
}
