#include <bits/stdc++.h>
using namespace std;

int main() {
    string a, b, c;
    cin >> a >> b >> c;
    if (a == b) cout << a << " and " << b << " are the same\n";
    if (c < a) cout << c << " comes before " << a << '\n';
    else cout << a << " comes before " << c << '\n';
    cout << "compare gives " << (a.compare(c) > 0 ? "positive" : "zero or negative") << '\n';
    return 0;
}
