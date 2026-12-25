#include <bits/stdc++.h>
using namespace std;

int main() {
    int p; cin >> p;   // the price of one cupcake is already read
    int b; cin >> b;   // the price of one box is already read
    int n; cin >> n;   // the number of cupcakes is already read

    // this gives a wrong total: find and fix the bug
    int total = p + b * n;
    cout << total << "\n";
    return 0;
}
