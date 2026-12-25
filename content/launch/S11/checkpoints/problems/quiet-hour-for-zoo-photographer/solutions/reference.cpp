#include <bits/stdc++.h>
using namespace std;

// sleeps holds {a, b}. Return the longest run of minutes with nobody asleep.
int longestAwake(int T, const vector<pair<int, int>>& sleeps) {
    vector<pair<int, int>> pieces;
    for (auto [a, b] : sleeps) {
        if (a < b) {
            pieces.push_back({a, b});
        } else {
            pieces.push_back({a, T});
            if (b > 0) pieces.push_back({0, b});
        }
    }
    sort(pieces.begin(), pieces.end());
    int best = 0, reach = pieces[0].second;
    for (size_t i = 1; i < pieces.size(); i++) {
        best = max(best, pieces[i].first - reach);  // viz: gap
        reach = max(reach, pieces[i].second);  // viz: reach
    }
    return max(best, pieces[0].first + (T - reach));  // viz: around
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, T;
    cin >> n >> T;
    vector<pair<int, int>> sleeps(n);
    for (auto& [a, b] : sleeps) cin >> a >> b;
    cout << longestAwake(T, sleeps) << '\n';
    return 0;
}
