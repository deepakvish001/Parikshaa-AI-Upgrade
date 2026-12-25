#include <bits/stdc++.h>
using namespace std;

// Return {the earliest most crowded day, the number of students on it}.
pair<int, int> busiestDay(int d, const vector<int>& a) {
    vector<int> same(d + 1, 0), washers(d + 1, 0);
    for (int v : a) same[v]++;
    for (int v = 1; v <= d; v++) {
        int here = same[v];
        if (here == 0) continue;
        for (int day = v; day <= d; day += v) {
            washers[day] += here;  // viz: add
        }
    }
    int best = 1;
    for (int day = 2; day <= d; day++)
        if (washers[day] >= washers[best]) best = day;
    return {best, washers[best]};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    auto [day, students] = busiestDay(d, a);
    cout << day << ' ' << students << '\n';
    return 0;
}
