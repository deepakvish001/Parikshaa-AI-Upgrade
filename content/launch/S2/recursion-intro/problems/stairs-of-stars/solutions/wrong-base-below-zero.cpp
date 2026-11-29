#include <bits/stdc++.h>
using namespace std;

string out;

// Wrong: the base case is n < 0, so the call stairs(0) is not a base case.
// It adds a row of 0 stars, an empty line, before the real rows.
void stairs(int n) {
    if (n < 0) return;
    stairs(n - 1);
    out += string(n, '*');
    out += '\n';
}

int main() {
    int n;
    cin >> n;
    stairs(n);
    cout << out;
    return 0;
}
