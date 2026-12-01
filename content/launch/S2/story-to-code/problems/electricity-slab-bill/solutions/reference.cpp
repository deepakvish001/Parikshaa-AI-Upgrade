#include <bits/stdc++.h>
using namespace std;

// The fixed 50, then each slab charges only the units that fall inside it.
// 8 * 10^9 does not fit in an int, so the bill is a long long.
long long billFor(long long u) {
    long long bill = 50;
    bill += 3 * min(u, 100LL);
    if (u > 100) bill += 5 * (min(u, 300LL) - 100);
    if (u > 300) bill += 8 * (u - 300);
    return bill;
}

vector<long long> allBills(const vector<long long>& units) {
    int n = units.size();
    vector<long long> bills(n);
    for (int i = 0; i < n; i++) {
        bills[i] = billFor(units[i]);  // viz: bill
    }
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
