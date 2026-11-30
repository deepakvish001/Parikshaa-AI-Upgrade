#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b, c;
    cin >> a >> b >> c;                 // viz: read
    int m = (a > b) ? a : b;            // viz: step1
    m = (m > c) ? m : c;                // viz: step2
    cout << m << "\n";                  // viz: print
    return 0;
}
