#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    cin >> n;                               // viz: read
    long long pairs2 = n * (n - 1);         // viz: product
    long long shakes = pairs2 / 2;          // viz: halve
    cout << shakes << "\n";                 // viz: print
    return 0;
}
