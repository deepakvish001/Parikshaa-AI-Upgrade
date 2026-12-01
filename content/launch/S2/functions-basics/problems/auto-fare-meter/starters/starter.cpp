#include <bits/stdc++.h>
using namespace std;

// Return the fare for a ride of km kilometres:
// first 2 km: flat 30; km 3 to 10: 15 each; every km after 10: 12 each.
long long fare(long long km) {
    // TODO: your code here
    return 0;
}

// One test case: read one ride, print its fare.
void solve() {
    long long km;
    cin >> km;
    cout << fare(km) << '\n';
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        solve();
    }
    return 0;
}
