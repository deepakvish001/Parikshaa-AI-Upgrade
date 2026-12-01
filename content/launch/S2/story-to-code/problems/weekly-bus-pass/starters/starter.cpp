#include <bits/stdc++.h>
using namespace std;

// Return the trips of week w (counted from 0): days 7w .. 7w + 6. The last week may be short.
long long tripsInWeek(const vector<int>& trips, int w) {
    // TODO: your code here
    return 0;
}

// Return the smallest total cost: for each week, the cheaper of tickets (c per trip) and the pass (p).
long long cheapestTotal(const vector<int>& trips, long long c, long long p) {
    // TODO: your code here
    return 0;
}

// Return how many weeks use a pass (only when the pass is strictly cheaper).
int passWeeks(const vector<int>& trips, long long c, long long p) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long c, p;
    cin >> n >> c >> p;
    vector<int> trips(n);
    for (int i = 0; i < n; i++) cin >> trips[i];
    long long total = cheapestTotal(trips, c, p);
    int passes = passWeeks(trips, c, p);
    cout << total << ' ' << passes << '\n';
    return 0;
}
