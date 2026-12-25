#include <bits/stdc++.h>
using namespace std;

// up[i] for i = 2..n, days[i] and coal[i] for i = 1..n. Return the n pairs {with, without}.
vector<pair<int, int>> withAndWithout(int n, int limit, const vector<int>& up, const vector<int>& days,
                                      const vector<int>& coal) {
    vector<int> sz(n + 1, 1), place(n + 1, 0), room(n + 1, 0), at(n);
    for (int v = n; v > 1; v--) sz[up[v]] += sz[v];
    for (int v = 1; v <= n; v++) {
        if (v > 1) {
            place[v] = room[up[v]];
            room[up[v]] += sz[v];
        }
        room[v] = place[v] + 1;
        at[place[v]] = v;
    }
    const int never = -1000000000;
    // head[x][d]: the most coal on ways from place 0 to place x in at most d days. tail: from x to the end.
    vector<vector<int>> head(n + 1, vector<int>(limit + 1, never)), tail(n + 1, vector<int>(limit + 1, 0));
    head[0].assign(limit + 1, 0);
    for (int x = 0; x < n; x++) {
        int v = at[x], c = days[v], a = coal[v];
        for (int d = c; d <= limit; d++) head[x + 1][d] = max(head[x + 1][d], head[x][d - c] + a);
        vector<int>& to = head[x + sz[v]];
        for (int d = 0; d <= limit; d++) to[d] = max(to[d], head[x][d]);  // viz: jump
    }
    vector<int> yes(n + 1, -1), skip(n + 1, 0);
    for (int x = n - 1; x >= 0; x--) {
        int v = at[x], c = days[v], a = coal[v], far = x + sz[v];
        int most = never;
        for (int d = 0; d <= limit; d++) most = max(most, head[x][d] + tail[far][limit - d]);
        skip[v] = most;
        for (int d = 0; d + c <= limit; d++) yes[v] = max(yes[v], head[x][d] + a + tail[x + 1][limit - c - d]);
        for (int d = 0; d <= limit; d++) {
            tail[x][d] = tail[far][d];
            if (d >= c) tail[x][d] = max(tail[x][d], tail[x + 1][d - c] + a);
        }
    }
    vector<pair<int, int>> answer;
    for (int v = 1; v <= n; v++) {
        if (v > 1) skip[v] = max(skip[v], skip[up[v]]);
        answer.push_back({yes[v], skip[v]});
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, limit;
    cin >> n >> limit;
    vector<int> days(n + 1), coal(n + 1), up(n + 1);
    for (int i = 1; i <= n; i++) cin >> days[i];
    for (int i = 1; i <= n; i++) cin >> coal[i];
    for (int i = 2; i <= n; i++) cin >> up[i];
    for (auto [yes, no] : withAndWithout(n, limit, up, days, coal)) cout << yes << ' ' << no << '\n';
    return 0;
}
