#include <bits/stdc++.h>
using namespace std;

// priority_queue is a MAX-heap by default. Both heaps here must give the SMALLEST first, so
// both use greater<>: busy holds (end, room) and its top is the room that frees first; freeRooms
// holds room numbers and its top is the lowest free room. A meeting ending at t frees its
// room for one starting at t, hence end <= s.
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
        while (!busy.empty() && busy.top().first <= s[i]) {
            freeRooms.push(busy.top().second);                                 // viz: free
            busy.pop();
        }
        int r;
        if (!freeRooms.empty()) {
            r = freeRooms.top();                                               // viz: reuse
            freeRooms.pop();
        } else {
            r = ++opened;                                                      // viz: open
        }
        room[i] = r;
        busy.push({e[i], r});
    }
    string out = to_string(opened) + '\n';
    for (int i = 0; i < n; i++) {
        if (i) out += ' ';
        out += to_string(room[i]);
    }
    out += '\n';                                                               // viz: answer
    cout << out;
    return 0;
}
