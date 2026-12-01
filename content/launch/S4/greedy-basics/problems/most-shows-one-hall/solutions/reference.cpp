#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    // Each show is {start, end, id}.
    vector<array<int, 3>> shows(n);
    for (int i = 0; i < n; i++) {
        cin >> shows[i][0] >> shows[i][1];
        shows[i][2] = i + 1;
    }
    // Earliest end first; on the same end time, the smaller id first.
    sort(shows.begin(), shows.end(), [](const array<int, 3>& a, const array<int, 3>& b) {
        if (a[1] != b[1]) return a[1] < b[1];
        return a[2] < b[2];
    });
    int lastEnd = -1;  // nothing chosen yet; every start time is >= 0
    vector<int> chosen;
    for (const auto& sh : shows) {
        int s = sh[0], e = sh[1], id = sh[2];
        if (s < lastEnd) {
            continue;  // viz: clash
        }
        // s >= lastEnd: a show may start exactly when the previous one ends.
        chosen.push_back(id);
        lastEnd = e;  // viz: take
    }
    string out = to_string(chosen.size()) + "\n";
    for (size_t i = 0; i < chosen.size(); i++) {
        if (i) out += ' ';
        out += to_string(chosen[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
