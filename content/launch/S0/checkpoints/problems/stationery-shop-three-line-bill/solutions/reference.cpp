#include <bits/stdc++.h>
using namespace std;

int main() {
    int p; cin >> p;   // the price of one notebook is already read
    int q; cin >> q;   // the number of notebooks is already read
    int m; cin >> m;   // the money paid is already read  // viz: read

    int total = p * q;  // viz: total
    cout << "Cost: " << q << " x " << p << " = " << total << "\n";  // viz: cost
    cout << "Paid: " << m << "\n";
    cout << "Change: " << m - total << "\n";  // viz: change
    return 0;
}
