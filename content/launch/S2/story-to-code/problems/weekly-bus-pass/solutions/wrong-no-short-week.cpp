#include <bits/stdc++.h>
using namespace std;

// Wrong: counts the weeks as n / 7, so the days of a short last week are never paid for.
int main() {
    int n;
    long long c, p;
    cin >> n >> c >> p;
    vector<int> trips(n);
    for (int i = 0; i < n; i++) cin >> trips[i];
    int weeks = n / 7;
    long long total = 0;
    int passes = 0;
    for (int w = 0; w < weeks; w++) {
        long long wt = 0;
        for (int i = 7 * w; i < 7 * w + 7; i++) wt += trips[i];
        long long ticket = c * wt;
        if (p < ticket) {
            total += p;
            passes++;
        } else {
            total += ticket;
        }
    }
    cout << total << ' ' << passes << '\n';
    return 0;
}
