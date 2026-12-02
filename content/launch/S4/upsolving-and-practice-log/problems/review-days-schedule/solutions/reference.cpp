#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    // A mistake made on day x comes back on days x + 1, x + 3, x + 7 and x + 21: 4 reviews each.
    // The largest day is 10^9 + 21, which still fits in an int.
    vector<int> days;
    days.reserve(4 * m);
    for (int k = 0; k < m; k++) {
        int x;
        cin >> x;
        days.push_back(x + 1); days.push_back(x + 3); days.push_back(x + 7); days.push_back(x + 21);
    }
    sort(days.begin(), days.end());  // viz: sorted
    // After sorting, equal days stand next to each other: count each run of equal days.
    vector<pair<int, int>> out;
    int day = days[0], cnt = 1;
    for (size_t i = 1; i < days.size(); i++) {
        if (days[i] == day) {
            cnt++;  // viz: same
        } else {
            out.push_back({day, cnt});
            day = days[i]; cnt = 1;  // viz: new
        }
    }
    out.push_back({day, cnt});
    string s = to_string(out.size()) + "\n";
    for (auto& [dd, c] : out) s += to_string(dd) + " " + to_string(c) + "\n";
    cout << s;
    return 0;
}
