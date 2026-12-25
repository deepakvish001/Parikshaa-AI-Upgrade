#include <bits/stdc++.h>
using namespace std;

// Return {day, reviews} for the day with the most reviews.
pair<int, int> busiestDay(const vector<int>& learned, const vector<int>& gaps) {
    vector<int> days;
    days.reserve(learned.size() * gaps.size());
    for (int d : learned)
        for (int g : gaps) days.push_back(d + g);
    sort(days.begin(), days.end());
    int bestDay = 0, best = 0, run = 0, last = 0;
    for (int day : days) {
        run = day == last ? run + 1 : 1;  // viz: review
        last = day;
        if (run >= best) {
            best = run;
            bestDay = day;
        }
    }
    return {bestDay, best};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> learned(n), gaps(k);
    for (int& d : learned) cin >> d;
    for (int& g : gaps) cin >> g;
    auto [day, reviews] = busiestDay(learned, gaps);
    cout << day << ' ' << reviews << '\n';
    return 0;
}
