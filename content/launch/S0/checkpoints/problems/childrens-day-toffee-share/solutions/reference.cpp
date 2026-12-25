#include <bits/stdc++.h>
using namespace std;

int main() {
    int t; cin >> t;   // the number of toffees is already read
    int s; cin >> s;   // the number of students is already read  // viz: read

    int each = t / s;  // viz: each
    int left = t - each * s;  // viz: left
    cout << "Each: " << each << "\n";
    cout << "Left: " << left << "\n";  // viz: show
    return 0;
}
