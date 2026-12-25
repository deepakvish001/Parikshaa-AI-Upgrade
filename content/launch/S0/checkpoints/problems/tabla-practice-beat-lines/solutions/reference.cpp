#include <bits/stdc++.h>
using namespace std;

int main() {
    string a;    // the first beat is already read
    string b;    // the second beat is already read
    cin >> a >> b;

    cout << a << " " << b << " " << a << '\n';  // viz: s1
    cout << a << "-" << b << '\n';  // viz: s2
    return 0;
}
