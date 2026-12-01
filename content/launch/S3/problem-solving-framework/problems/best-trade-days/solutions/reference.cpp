#include <bits/stdc++.h>
using namespace std;

// Running minimum: for each sell day the best buy day is the first cheapest earlier day.
// Strict < when moving the minimum and strict > when replacing the best trade keep the
// earliest buy day, and then the earliest sell day, on ties.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> price(n + 1);
    for (int i = 1; i <= n; i++) cin >> price[i];
    long long low = price[1], best = 0;
    int low_day = 1, buy = 0, sell = 0;
    for (int day = 1; day <= n; day++) {
        long long p = price[day];
        long long gain = p - low;                                              // viz: day
        if (gain > best) {
            best = gain;
            buy = low_day;
            sell = day;
        }
        if (p < low) {
            low = p;
            low_day = day;
        }
    }
    string out = to_string(best) + " " + to_string(buy) + " " + to_string(sell) + "\n"; // viz: answer
    cout << out;
    return 0;
}
