#include <bits/stdc++.h>
using namespace std;

vector<int> firstDays(const vector<int>& verified, const vector<pair<int, int>>& friendships,
                      const vector<pair<int, int>>& questions) {
    int n = verified.size();
    vector<int> parent(n + 1), joined(n + 1, 0), size(n + 1, 1);
    vector<vector<int>> days(n + 1, vector<int>(1, 0)), counts(n + 1, vector<int>(1, 0));
    for (int i = 0; i <= n; i++) parent[i] = i;
    for (int i = 1; i <= n; i++) counts[i][0] = verified[i - 1];
    auto root = [&](int x) {
        while (parent[x] != x) x = parent[x];
        return x;
    };
    for (int day = 1; day <= (int)friendships.size(); day++) {
        int a = root(friendships[day - 1].first), b = root(friendships[day - 1].second);
        if (a == b) continue;
        if (size[a] < size[b]) swap(a, b);
        parent[b] = a;
        joined[b] = day;
        size[a] += size[b];
        int total = counts[a].back() + counts[b].back();
        days[a].push_back(day);
        counts[a].push_back(total);  // viz: join
    }
    vector<int> answers;
    for (auto [u, s] : questions) {
        int x = u, since = 0;
        while (true) {
            int at = max(upper_bound(counts[x].begin(), counts[x].end(), s) - counts[x].begin(),
                         lower_bound(days[x].begin(), days[x].end(), since) - days[x].begin());
            if (at < (int)days[x].size()) {
                answers.push_back(days[x][at]);
                break;
            }
            if (parent[x] == x) {
                answers.push_back(-1);
                break;
            }
            since = joined[x];
            x = parent[x];
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> verified(n);
    for (int& v : verified) cin >> v;
    vector<pair<int, int>> friendships(m), questions(q);
    for (auto& f : friendships) cin >> f.first >> f.second;
    for (auto& f : questions) cin >> f.first >> f.second;
    for (int day : firstDays(verified, friendships, questions)) cout << day << '\n';
    return 0;
}
