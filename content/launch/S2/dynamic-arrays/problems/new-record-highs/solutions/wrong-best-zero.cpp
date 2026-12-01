#include <bits/stdc++.h>
using namespace std;

// Wrong: starts the record at 0 instead of at day 1's points. When the points are negative,
// day 1 (and every later negative "record") never beats 0, so those days are missed.
vector<int> recordDays(const vector<long long>& s) {
    long long best = 0;
    vector<int> days;
    for (int i = 0; i < (int)s.size(); i++) {
        if (s[i] > best) {
            best = s[i];
            days.push_back(i + 1);
        }
    }
    return days;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> s(n);
    for (int i = 0; i < n; i++) cin >> s[i];
    vector<int> days = recordDays(s);
    cout << days.size() << '\n';
    for (size_t i = 0; i < days.size(); i++) {
        if (i > 0) cout << ' ';
        cout << days[i];
    }
    cout << '\n';
    return 0;
}
