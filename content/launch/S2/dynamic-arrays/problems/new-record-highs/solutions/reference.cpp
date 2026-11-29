#include <bits/stdc++.h>
using namespace std;

// A NEW list of the days (counted from 1) whose points beat every earlier day.
// Day 1 has no earlier day, so it always counts, and best starts at a real score: s[0].
vector<int> recordDays(const vector<long long>& s) {
    long long best = s[0];
    vector<int> days = {1};  // viz: first
    for (int i = 1; i < (int)s.size(); i++) {
        if (s[i] <= best) continue;  // viz: same
        best = s[i];
        days.push_back(i + 1);  // viz: record
    }
    return days;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> s;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        s.push_back(x);
    }
    vector<int> days = recordDays(s);
    string out = to_string(days.size()) + "\n";
    for (size_t i = 0; i < days.size(); i++) {
        if (i > 0) out += ' ';
        out += to_string(days[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
