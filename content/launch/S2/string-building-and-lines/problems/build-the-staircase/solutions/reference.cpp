#include <bits/stdc++.h>
using namespace std;

// Row i (1..n) is n - i spaces and then i '#'.
string staircase(int n) {
    string out;
    for (int i = 1; i <= n; i++) {
        int gap = n - i;  // viz: gap
        string row(gap, ' ');
        row.append(i, '#');  // viz: row
        out += row;
        out += '\n';
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    cout << staircase(n);
    return 0;
}
