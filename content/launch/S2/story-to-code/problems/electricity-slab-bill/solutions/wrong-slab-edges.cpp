#include <bits/stdc++.h>
using namespace std;

// Wrong: "the second slab starts at unit 101, so subtract 101". Units 101..u are
// u - 100 units, not u - 101, so every bill above 100 units is short by 5, and
// every bill above 300 units is short by 5 + 8 = 13.
long long billFor(long long u) {
    long long bill;
    if (u <= 100) bill = 3 * u;
    else if (u <= 300) bill = 300 + 5 * (u - 101);
    else bill = 300 + 5 * 199 + 8 * (u - 301);
    return bill + 50;
}

vector<long long> allBills(const vector<long long>& units) {
    int n = units.size();
    vector<long long> bills(n);
    for (int i = 0; i < n; i++) bills[i] = billFor(units[i]);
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
    for (int i = 0; i < n; i++) {
        if (i > 0) cout << ' ';
        cout << bills[i];
    }
    cout << '\n';
    return 0;
}
