#include <bits/stdc++.h>
using namespace std;

// WRONG: keeps each open room as (price, number). The last pair <= (b, INT_MAX) then has the
// largest price <= b but the LARGEST room number on that price, not the smallest.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> p(n), c(n), b(m), s(m);
    for (int i = 0; i < n; i++) cin >> p[i] >> c[i];
    for (int j = 0; j < m; j++) cin >> b[j] >> s[j];
    vector<int> bySeats(n), order(m);
    iota(bySeats.begin(), bySeats.end(), 0);
    iota(order.begin(), order.end(), 0);
    sort(bySeats.begin(), bySeats.end(), [&](int x, int y) { return c[x] > c[y]; });
    sort(order.begin(), order.end(), [&](int x, int y) { return s[x] != s[y] ? s[x] > s[y] : x < y; });
    set<pair<int, int>> open;
    vector<int> ans(m, -1);
    int nxt = 0;
    for (int j : order) {
        while (nxt < n && c[bySeats[nxt]] >= s[j]) {
            int room = bySeats[nxt] + 1;
            open.insert({p[room - 1], room});
            nxt++;
        }
        auto it = open.upper_bound({b[j], INT_MAX});
        if (it == open.begin()) {
            ans[j] = -1;
            continue;
        }
        --it;
        int room = it->second;
        open.erase(it);
        ans[j] = room;
    }
    string out;
    for (int j = 0; j < m; j++) out += to_string(ans[j]) + '\n';
    cout << out;
    return 0;
}
