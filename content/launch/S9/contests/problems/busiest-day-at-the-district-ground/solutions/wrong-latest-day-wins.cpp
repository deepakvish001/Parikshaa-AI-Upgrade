#include <bits/stdc++.h>
using namespace std;

// p: the gaps of the athletes. Return {day, number of athletes} for days 1..d.
pair<int, int> busiestDay(int n, int d, const vector<int>& p) {
    vector<int> same(d + 1, 0), here(d + 1, 0);
    for (int g : p)
        if (g <= d) same[g]++;
    for (int g = 1; g <= d; g++) {
        if (same[g] == 0) continue;
        for (int day = g; day <= d; day += g) here[day] += same[g];  // viz: add
    }
    int best = 1;
    for (int day = 2; day <= d; day++)
        if (here[day] >= here[best]) best = day;
    return {best, here[best]};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> p(n);
    for (int& g : p) cin >> g;
    auto [day, howMany] = busiestDay(n, d, p);
    cout << day << ' ' << howMany << '\n';
    return 0;
}
