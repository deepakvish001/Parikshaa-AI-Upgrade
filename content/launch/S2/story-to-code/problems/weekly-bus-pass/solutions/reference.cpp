#include <bits/stdc++.h>
using namespace std;

// Week w (counted from 0) is days 7w .. 7w + 6. The last week may be short.
long long tripsInWeek(const vector<int>& trips, int w) {
    int n = trips.size();
    int start = 7 * w;
    int end = start + 7;
    if (end > n) end = n;
    long long s = 0;
    for (int i = start; i < end; i++) s += trips[i];
    return s;
}

long long cheapestTotal(const vector<int>& trips, long long c, long long p) {
    int weeks = (trips.size() + 6) / 7;
    long long total = 0;
    for (int w = 0; w < weeks; w++) {
        long long wt = tripsInWeek(trips, w);  // viz: week
        long long ticket = c * wt;
        long long best = ticket <= p ? ticket : p;
        total += best;  // viz: add
    }
    return total;
}

// A week uses a pass only when the pass is strictly cheaper than the tickets.
int passWeeks(const vector<int>& trips, long long c, long long p) {
    int weeks = (trips.size() + 6) / 7;
    int count = 0;
    for (int w = 0; w < weeks; w++)
        if (p < c * tripsInWeek(trips, w)) count++;
    return count;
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
