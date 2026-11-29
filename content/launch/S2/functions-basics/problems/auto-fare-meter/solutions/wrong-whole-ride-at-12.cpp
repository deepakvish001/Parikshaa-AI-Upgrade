#include <bits/stdc++.h>
using namespace std;

// Wrong: for a ride longer than 10 km it charges every km at 12,
// forgetting that the first 10 km have their own prices.
long long fare(long long km) {
    if (km <= 2) return 30;
    if (km <= 10) return 30 + (km - 2) * 15;
    return km * 12;
}

void solve() {
    long long km;
    cin >> km;
    cout << fare(km) << '\n';
}

int main() {
    int t;
    cin >> t;
    while (t--) solve();
    return 0;
}
