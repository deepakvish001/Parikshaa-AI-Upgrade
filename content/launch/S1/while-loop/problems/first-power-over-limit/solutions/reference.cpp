#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, L;
    cin >> a >> L;
    int k = 1;
    long long p = a;                     // viz: read
    // p is always a^k; p <= L / a means p * a <= L, tested without computing p * a
    while (p <= L / a) {
        p = p * a;
        k++;                             // viz: round
    }
    if (p <= L) {
        k++;                             // viz: last
    }
    cout << k << "\n";                   // viz: print
    return 0;
}
