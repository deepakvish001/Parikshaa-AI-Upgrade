#include <bits/stdc++.h>
using namespace std;

// shows holds (s, e) pairs. Return the longest free stretch.
long long longestQuiet(long long T, long long c, vector<pair<int, int>> shows) {
    sort(shows.begin(), shows.end());
    long long reach = 0, best = 0;
    for (auto& [s, e] : shows) {
        best = max(best, (long long)s - reach);
        reach = max(reach, e + c);  // viz: show
    }
    return max(best, T - reach);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long T, c;
    cin >> n >> T >> c;
    vector<pair<int, int>> shows(n);
    for (auto& [s, e] : shows) cin >> s >> e;
    cout << longestQuiet(T, c, shows) << '\n';
    return 0;
}
