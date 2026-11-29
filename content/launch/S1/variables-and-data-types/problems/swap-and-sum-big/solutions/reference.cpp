#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long p, q;
    cin >> p >> q;                       // viz: read
    long long temp = p;
    p = q;
    q = temp;                            // viz: swap
    cout << p << " " << q << "\n";       // viz: line1
    long long total = p + q;             // viz: add
    cout << total << "\n";               // viz: line2
    return 0;
}
