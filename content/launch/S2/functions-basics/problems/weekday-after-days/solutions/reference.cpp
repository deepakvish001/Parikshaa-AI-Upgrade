#include <bits/stdc++.h>
using namespace std;

// Turn a day number into its name: 0 is Monday, 6 is Sunday.
string dayName(int d) {
    if (d == 0) return "Monday";
    if (d == 1) return "Tuesday";
    if (d == 2) return "Wednesday";
    if (d == 3) return "Thursday";
    if (d == 4) return "Friday";
    if (d == 5) return "Saturday";
    return "Sunday";
}

// Every 7 days the week comes back to the same day, so only k % 7 matters.
// k can be up to 10^18, so it must be long long.
int dayAfter(int d, long long k) {
    int step = (int) (k % 7);      // viz: shrink
    int target = (d + step) % 7;  // viz: wrap
    return target;
}

// One test case: read today's day number and k, print the name of the day after k days.
void solve() {
    int d;
    long long k;
    cin >> d >> k;
    int target = dayAfter(d, k);
    string name = dayName(target);
    cout << name << '\n';  // viz: print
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
