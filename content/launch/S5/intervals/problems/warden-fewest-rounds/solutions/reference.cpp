#include <bits/stdc++.h>
using namespace std;

// students: (l, r) pairs; the student is in the hall during [l, r], both minutes included.
int fewestRounds(vector<pair<long long, long long>>& students) {
    // Greedy by end: the student who leaves first decides when the next round must happen.
    sort(students.begin(), students.end(),
         [](const pair<long long, long long>& x, const pair<long long, long long>& y) { return x.second < y.second; });
    long long last = 0;  // minute of the latest round so far (0 means no round yet)
    int rounds = 0;
    for (auto& s : students) {
        long long l = s.first, r = s.second;
        if (l <= last) {
            // Already in the hall at minute `last`: seen.
            continue;  // viz: seen
        }
        // Not seen yet: the latest moment that still catches this student is r.
        last = r;
        rounds += 1;  // viz: round
    }
    return rounds;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<pair<long long, long long>> students(n);
        for (auto& s : students) cin >> s.first >> s.second;
        out += to_string(fewestRounds(students)) + "\n";
    }
    cout << out;
    return 0;
}
