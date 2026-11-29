#include <bits/stdc++.h>
using namespace std;

// Return the bill for u units: 50 fixed, units 1-100 at 3, 101-300 at 5, the rest at 8.
long long billFor(long long u) {
    // TODO: your code here
    return 0;
}

// Return the bill of every meter, in the same order.
vector<long long> allBills(const vector<long long>& units) {
    int n = units.size();
    vector<long long> bills(n);
    // TODO: your code here
    return bills;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> units(n);
    for (int i = 0; i < n; i++) cin >> units[i];
    vector<long long> bills = allBills(units);
    string out;
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(bills[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
