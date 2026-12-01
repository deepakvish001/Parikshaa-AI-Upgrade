#include <bits/stdc++.h>
using namespace std;

long long fare(long long km) {
    long long cost;
    // Slab 1: the first 2 km cost a flat 30.
    if (km <= 2) {
        cost = 30;  // viz: flat
    // Slab 2: km 3 to 10 cost 15 each, on top of the 30.
    } else if (km <= 10) {
        cost = 30 + (km - 2) * 15;  // viz: middle
    // Slab 3: the first 10 km cost 30 + 8 * 15 = 150, then 12 for each km after 10.
    } else {
        cost = 30 + 8 * 15 + (km - 10) * 12;  // viz: long
    }
    return cost;
}

// One test case: read one ride, print its fare.
void solve() {
    long long km;
    cin >> km;
    long long answer = fare(km);
    cout << answer << '\n';  // viz: print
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
