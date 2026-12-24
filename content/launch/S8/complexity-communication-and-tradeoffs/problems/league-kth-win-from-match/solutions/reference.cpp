#include <bits/stdc++.h>
using namespace std;

// winner[i] won match i + 1. Each query is {t, l, k}.
vector<int> winMatches(const vector<int>& winner, const vector<array<int, 3>>& queries) {
    vector<vector<int>> wins(winner.size() + 1);
    for (int match = 1; match <= (int)winner.size(); match++) {
        wins[winner[match - 1]].push_back(match);  // viz: keep
    }
    vector<int> answers;
    for (const auto& [t, l, k] : queries) {
        const vector<int>& days = wins[t];
        int at = lower_bound(days.begin(), days.end(), l) - days.begin() + k - 1;
        answers.push_back(at < (int)days.size() ? days[at] : -1);  // viz: answer
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> winner(n);
    for (int& w : winner) cin >> w;
    vector<array<int, 3>> queries(q);
    for (auto& x : queries) cin >> x[0] >> x[1] >> x[2];
    for (int a : winMatches(winner, queries)) cout << a << ' ';
    cout << '\n';
    return 0;
}
