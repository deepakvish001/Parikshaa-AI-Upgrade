#include <bits/stdc++.h>
using namespace std;

// Return a NEW list of the days (counted from 1) whose points beat every earlier day.
// Day 1 always counts.
vector<int> recordDays(const vector<long long>& s) {
    vector<int> days;
    // TODO: your code here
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
