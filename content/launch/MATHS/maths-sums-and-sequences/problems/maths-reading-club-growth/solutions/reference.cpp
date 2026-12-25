#include <bits/stdc++.h>
using namespace std;

// a join on day 1, then r times the day before. Return the first day with total >= goal.
long long firstDay(long long a, long long r, long long goal) {
    if (r == 1) return (goal + a - 1) / a;
    long long term = a;
    long long total = a;
    long long day = 1;
    while (total < goal) {
        day++;
        if (term > (goal - total) / r) break;
        term *= r;
        total += term;  // viz: add
    }
    return day;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    vector<long long> days;
    for (int i = 0; i < t; i++) {
        long long a, r, goal;
        cin >> a >> r >> goal;
        days.push_back(firstDay(a, r, goal));  // viz: club
    }
    for (long long day : days) cout << day << '\n';
    return 0;
}
