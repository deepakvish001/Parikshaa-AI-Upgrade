#include <bits/stdc++.h>
using namespace std;

string out;  // the rows of the staircase, top to bottom

void stairs(int n) {
    // Base case: a staircase with 0 steps has no rows.
    if (n == 0) return;  // viz: base
    // Leap of faith: stairs(n - 1) adds rows 1 .. n - 1. We add the row of n stars after it.
    stairs(n - 1);
    string row(n, '*');
    out += row;  // viz: row
    out += '\n';
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    stairs(n);
    cout << out;
    return 0;
}
