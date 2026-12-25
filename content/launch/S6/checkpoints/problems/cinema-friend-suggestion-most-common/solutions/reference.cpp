#include <bits/stdc++.h>
using namespace std;

// pairs holds the friendships. Return {member, common friends}.
pair<int, int> suggestFriend(int n, const vector<pair<int, int>>& pairs, int s) {
    vector<vector<int>> friends(n + 1);
    for (auto& p : pairs) {
        friends[p.first].push_back(p.second);
        friends[p.second].push_back(p.first);
    }
    vector<int> common(n + 1, 0);
    for (int f : friends[s])
        for (int x : friends[f]) common[x]++;  // viz: meet
    common[s] = 0;
    for (int f : friends[s]) common[f] = 0;
    int best = 0;
    for (int v = 1; v <= n; v++)
        if (common[v] > common[best]) best = v;
    return {best, common[best]};
}

int main() {
    int n, m, s;
    cin >> n >> m >> s;
    vector<pair<int, int>> pairs(m);
    for (auto& p : pairs) cin >> p.first >> p.second;
    auto [v, c] = suggestFriend(n, pairs, s);
    cout << v << ' ' << c << '\n';
    return 0;
}
