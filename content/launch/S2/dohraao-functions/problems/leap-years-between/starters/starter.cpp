#include <bits/stdc++.h>
using namespace std;

// Return true if y is a leap year (rules: 400, then 100, then 4).
bool isLeap(long long y) {
    // TODO: your code here
    return false;
}

// Return how many years from y1 to y2 (both included) are leap years. Tip: use isLeap.
long long countLeapYears(long long y1, long long y2) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long y1, y2;
        cin >> y1 >> y2;
        cout << countLeapYears(y1, y2) << '\n';
    }
    return 0;
}
