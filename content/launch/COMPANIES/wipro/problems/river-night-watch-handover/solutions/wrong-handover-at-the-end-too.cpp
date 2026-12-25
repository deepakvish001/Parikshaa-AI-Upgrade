#include <bits/stdc++.h>
using namespace std;

// Villager i can come at s[i] and stays until e[i]. Return the count, or -1.
int fewestWatchers(int n, int L, int h, const vector<int>& s, const vector<int>& e) {
    vector<pair<int, int>> shifts(n);
    for (int i = 0; i < n; i++) shifts[i] = {s[i], e[i]};
    sort(shifts.begin(), shifts.end());
    int at = 0, end = 0, best = 0, count = 0;
    while (count == 0 || end < L + h) {
        int limit = count ? end - h : 0;
        while (at < n && shifts[at].first <= limit) {
            best = max(best, shifts[at].second);  // viz: look
            at++;
        }
        if (best <= end) return -1;
        end = best;
        count++;  // viz: pick
    }
    return count;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L, h;
    cin >> n >> L >> h;
    vector<int> s(n), e(n);
    for (int i = 0; i < n; i++) cin >> s[i] >> e[i];
    cout << fewestWatchers(n, L, h, s, e) << '\n';
    return 0;
}
