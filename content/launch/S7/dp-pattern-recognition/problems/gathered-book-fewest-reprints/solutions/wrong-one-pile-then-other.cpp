#include <bits/stdc++.h>
using namespace std;

int main() {
    string a, b, c;
    cin >> a >> b >> c;
    string x = a + b, y = b + a;
    int first = 0, second = 0;
    for (int i = 0; i < (int)c.size(); i++) {
        first += x[i] != c[i];
        second += y[i] != c[i];
    }
    cout << min(first, second) << '\n';
}
