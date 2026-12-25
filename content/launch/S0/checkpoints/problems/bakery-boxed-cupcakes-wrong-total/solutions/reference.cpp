#include <bits/stdc++.h>
using namespace std;

int main() {
    int p; cin >> p;   // the price of one cupcake is already read
    int b; cin >> b;   // the price of one box is already read
    int n; cin >> n;   // the number of cupcakes is already read  // viz: read

    int total = (p + b) * n;  // viz: total
    cout << total << "\n";  // viz: show
    return 0;
}
