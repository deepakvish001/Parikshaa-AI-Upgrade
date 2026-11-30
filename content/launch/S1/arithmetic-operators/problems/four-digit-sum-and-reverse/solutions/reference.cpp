#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                       // viz: read
    int d1 = n / 1000;          // thousands
    int d2 = n / 100 % 10;      // hundreds
    int d3 = n / 10 % 10;       // tens
    int d4 = n % 10;                                // viz: digits
    int s = d1 + d2 + d3 + d4;                      // viz: sum
    int rev = d4 * 1000 + d3 * 100 + d2 * 10 + d1;  // viz: rev
    cout << s << " " << rev << "\n";                // viz: print
    return 0;
}
