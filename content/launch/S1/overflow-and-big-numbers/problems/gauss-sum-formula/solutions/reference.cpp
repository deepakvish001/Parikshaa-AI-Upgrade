#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    cin >> n;                               // viz: read
    long long prod = n * (n + 1);           // viz: multiply
    long long total = prod / 2;             // viz: halve
    cout << total << "\n";                  // viz: print
    return 0;
}
