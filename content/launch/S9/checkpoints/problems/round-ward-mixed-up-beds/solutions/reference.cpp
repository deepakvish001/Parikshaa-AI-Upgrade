#include <bits/stdc++.h>
using namespace std;

// p[i] is the patient in bed i + 1. Return the fewest porter trips.
int fewestPorterTrips(int n, const vector<int>& p) {
    if (n % 2 == 1) return 0;
    int trips = 0;
    for (int i = 0; i < n; i += 2) {
        trips += 1 - p[i] % 2;  // viz: bed
    }
    return trips;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n);
    for (int& x : p) cin >> x;
    cout << fewestPorterTrips(n, p) << '\n';
    return 0;
}
