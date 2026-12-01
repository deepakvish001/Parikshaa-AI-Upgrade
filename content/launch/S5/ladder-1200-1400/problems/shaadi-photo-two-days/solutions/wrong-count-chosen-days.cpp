#include <bits/stdc++.h>
using namespace std;

// The same greedy order, but for every stay it counts the chosen days inside it by walking over
// the days of the stay one by one: correct, but long stays make it about 10^10 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<int, int>> st(n);
    for (auto& s : st) cin >> s.first >> s.second;
    sort(st.begin(), st.end(), [](const pair<int, int>& x, const pair<int, int>& y) {
        if (x.second != y.second) return x.second < y.second;
        return x.first > y.first;
    });
    vector<char> chosen(1000002, 0);
    int days = 0;
    for (auto& s : st) {
        int inside = 0;
        for (int d = s.first; d <= s.second && inside < 2; d++)
            if (chosen[d]) inside++;
        if (inside >= 2) continue;
        if (inside == 1) {
            int d = chosen[s.second] ? s.second - 1 : s.second;
            chosen[d] = 1;
            days++;
        } else {
            chosen[s.second - 1] = chosen[s.second] = 1;
            days += 2;
        }
    }
    cout << days << "\n";
    return 0;
}
