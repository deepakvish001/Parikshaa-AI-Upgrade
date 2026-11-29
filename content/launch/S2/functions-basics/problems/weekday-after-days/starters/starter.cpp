#include <bits/stdc++.h>
using namespace std;

// Return the name of day number d: 0 is "Monday", 1 is "Tuesday", ..., 6 is "Sunday".
string dayName(int d) {
    // TODO: your code here
    return "";
}

// Return the day number (0 to 6) that comes k days after day d.
// k can be up to 10^18, so it is a long long.
int dayAfter(int d, long long k) {
    // TODO: your code here
    return 0;
}

// One test case: read today's day number and k, print the name of the day after k days.
void solve() {
    int d;
    long long k;
    cin >> d >> k;
    cout << dayName(dayAfter(d, k)) << '\n';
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
