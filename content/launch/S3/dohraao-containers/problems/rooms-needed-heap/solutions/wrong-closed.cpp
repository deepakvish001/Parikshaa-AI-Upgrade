#include <bits/stdc++.h>
using namespace std;

// Bug: treats meetings as closed intervals [s, e], so a room whose meeting ends at time s is
// NOT free for a meeting starting at s (busy.top().first < s instead of <=). Back-to-back
// meetings then need an extra room.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> s(n), e(n);
    for (int i = 0; i < n; i++) cin >> s[i] >> e[i];
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    stable_sort(order.begin(), order.end(), [&](int a, int b) { return s[a] < s[b]; });
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> busy;
    priority_queue<int, vector<int>, greater<int>> freeRooms;
    vector<int> room(n);
    int opened = 0;
    for (int i : order) {
        while (!busy.empty() && busy.top().first < s[i]) {
            freeRooms.push(busy.top().second);
            busy.pop();
        }
        int r;
        if (!freeRooms.empty()) {
            r = freeRooms.top();
            freeRooms.pop();
        } else {
            r = ++opened;
        }
        room[i] = r;
        busy.push({e[i], r});
    }
    string out = to_string(opened) + '\n';
    for (int i = 0; i < n; i++) {
        if (i) out += ' ';
        out += to_string(room[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
