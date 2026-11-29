#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b, c, d;
    cin >> a >> b >> c >> d;                                     // viz: read
    int temp = a;
    a = d;
    d = temp;                                                    // viz: swap-ends
    temp = b;
    b = c;
    c = temp;                                                    // viz: swap-middle
    cout << a << " " << b << " " << c << " " << d << "\n";       // viz: print
    return 0;
}
