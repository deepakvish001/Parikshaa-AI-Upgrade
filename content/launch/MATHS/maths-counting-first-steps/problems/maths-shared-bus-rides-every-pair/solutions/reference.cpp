#include <bits/stdc++.h>
using namespace std;

// rides holds the bus numbers of all students' lists, one after another. Return the sum over pairs.
long long sharedRides(int b, const vector<int>& rides) {
    vector<int> riders(b + 1, 0);
    long long total = 0;
    for (int bus : rides) {
        total += riders[bus];  // viz: ride
        riders[bus]++;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, b;
    cin >> n >> b;
    vector<int> rides;
    for (int i = 0; i < n; i++) {
        int t;
        cin >> t;
        while (t--) {
            int bus;
            cin >> bus;
            rides.push_back(bus);
        }
    }
    cout << sharedRides(b, rides) << '\n';
    return 0;
}
