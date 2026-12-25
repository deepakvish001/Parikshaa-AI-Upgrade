#include <bits/stdc++.h>
using namespace std;

// Road i joins u[i] and v[i]. Return n - 1 answers, one for each road.
vector<int> worstTrips(int n, const vector<int>& u, const vector<int>& v) {
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; i++) {
        adj[u[i]].push_back(v[i]);
        adj[v[i]].push_back(u[i]);
    }
    vector<int> parent(n + 1, 0), order = {1};
    for (int at = 0; at < (int)order.size(); at++) {
        int x = order[at];
        for (int y : adj[x])
            if (y != parent[x]) {
                parent[y] = x;
                order.push_back(y);
            }
    }
    vector<array<pair<int, int>, 4>> arm(n + 1);
    vector<array<pair<int, int>, 3>> inner(n + 1);
    for (int x = 0; x <= n; x++) arm[x].fill({0, 0}), inner[x].fill({0, 0});
    vector<int> longIn(n + 1, 0);
    for (int at = n - 1; at >= 1; at--) {
        int c = order[at], p = parent[c];
        longIn[c] = max(inner[c][0].first, arm[c][0].first + arm[c][1].first);
        arm[p][3] = {arm[c][0].first + 1, c};  // viz: below
        for (int i = 3; i > 0 && arm[p][i].first > arm[p][i - 1].first; i--) swap(arm[p][i], arm[p][i - 1]);
        inner[p][2] = {longIn[c], c};
        for (int i = 2; i > 0 && inner[p][i].first > inner[p][i - 1].first; i--) swap(inner[p][i], inner[p][i - 1]);
    }
    vector<int> upArm(n + 1, 0), upLong(n + 1, 0);
    for (int at = 1; at < n; at++) {
        int c = order[at], p = parent[c];
        int first = upArm[p], second = 0;
        for (int i = 0; i < 3; i++) {
            if (arm[p][i].second == c) continue;
            int value = arm[p][i].first;
            if (value > first) {
                second = first;
                first = value;
            } else if (value > second) {
                second = value;
            }
        }
        upArm[c] = first + 1;
        int other = inner[p][0].second != c ? inner[p][0].first : inner[p][1].first;
        upLong[c] = max({upLong[p], other, first + second});  // viz: above
    }
    vector<int> answer(n - 1);
    for (int i = 0; i < n - 1; i++) {
        int c = parent[u[i]] == v[i] ? u[i] : v[i];
        int one = longIn[c], two = upLong[c];
        answer[i] = max({one, two, (one + 1) / 2 + (two + 1) / 2 + 1});
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> u(n - 1), v(n - 1);
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i];
    vector<int> answer = worstTrips(n, u, v);
    for (int i = 0; i < n - 1; i++) cout << answer[i] << (i + 2 == n ? '\n' : ' ');
    return 0;
}
