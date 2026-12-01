#include <bits/stdc++.h>
using namespace std;

// Wrong: treats a student who arrives exactly at the minute of the last round as unseen (l < last),
// but the ends are included, so that student was in the hall during the round. It makes extra rounds.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<pair<long long, long long>> st(n);
        for (auto& s : st) cin >> s.first >> s.second;
        sort(st.begin(), st.end(), [](const pair<long long, long long>& x, const pair<long long, long long>& y) {
            return x.second < y.second;
        });
        long long last = 0;
        int rounds = 0;
        for (auto& s : st) {
            if (s.first < last) continue;
            last = s.second;
            rounds++;
        }
        cout << rounds << "\n";
    }
    return 0;
}
