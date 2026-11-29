#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, b, m;
    cin >> a >> b >> m;                 // viz: read
    long long product = a * b;          // viz: product
    long long code = product % m;       // viz: mod
    cout << code << "\n";               // viz: print
    return 0;
}
