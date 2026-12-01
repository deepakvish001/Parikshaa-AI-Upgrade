#include <bits/stdc++.h>
using namespace std;

// The contest template: fast I/O, all output in 1 string printed once.
// Times are "HH:MM" strings; turn each into a minute of the day, 0..1439.
string out;

void solve(const vector<int>& hall, const vector<string>& start, const vector<string>& end) {
    // TODO: append the number of clash blocks, each block "hall HH:MM HH:MM", then "hall busy"
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> hall(n);
    vector<string> start(n), end(n);
    for (int i = 0; i < n; i++) cin >> hall[i] >> start[i] >> end[i];
    solve(hall, start, end);
    cout << out;
    return 0;
}
