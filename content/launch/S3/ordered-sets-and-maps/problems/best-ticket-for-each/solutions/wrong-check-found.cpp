#include <bits/stdc++.h>
using namespace std;

// WRONG: opens every room at the start and checks the seats only of the room it finds. If
// the priciest room within the budget is too small, it prints -1, even when a cheaper room
// that fits is still free.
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
        while (nxt < n) {
            int room = bySeats[nxt] + 1;
            open.insert({p[room - 1], -room});
            nxt++;
        }
        auto it = open.upper_bound({b[j], INT_MAX});
        if (it == open.begin()) {
            ans[j] = -1;
            continue;
        }
        --it;
        int room = -it->second;
        if (c[room - 1] < s[j]) {   // the bug: gives up instead of looking at cheaper rooms
            ans[j] = -1;
            continue;
        }
        open.erase(it);
        ans[j] = room;
    }
    string out;
    for (int j = 0; j < m; j++) out += to_string(ans[j]) + '\n';
    cout << out;
    return 0;
}
