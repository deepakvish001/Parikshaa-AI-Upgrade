#include <bits/stdc++.h>
using namespace std;

unordered_map<int, pair<string, int>> inside;
unordered_map<string, pair<long long, int>> totals;

// The card enters this station at time t.
void checkIn(int card, const string& station, int t) {
    inside[card] = {station, t};  // viz: enter
}

// The card leaves at this station at time t.
void checkOut(int card, const string& station, int t) {
    auto from = inside[card];
    inside.erase(card);
    auto& total = totals[from.first + "-" + station];
    total.first += t - from.second;
    total.second++;  // viz: leave
}

// Return the average ride time from start to end.
double average(const string& start, const string& end) {
    auto total = totals[start + "-" + end];
    return (double)total.first / total.second;  // viz: ask
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    cout << fixed << setprecision(6);
    while (q--) {
        string op;
        cin >> op;
        if (op == "avg") {
            string a, b;
            cin >> a >> b;
            cout << average(a, b) << '\n';
        } else {
            int card, t;
            string station;
            cin >> card >> station >> t;
            if (op == "in") checkIn(card, station, t);
            else checkOut(card, station, t);
        }
    }
    return 0;
}
