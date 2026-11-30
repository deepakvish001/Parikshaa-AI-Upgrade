#include <bits/stdc++.h>
using namespace std;

// Bug: the busy rooms are kept in the default priority_queue<pair<int,int>>, which is a
// MAX-heap, so top() is the meeting that ends LAST. The loop "free rooms while the top has
// ended" stops at once whenever the latest meeting is still running, so rooms that are
// really free are not reused and extra rooms are opened.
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
    priority_queue<pair<int, int>> busy;
    priority_queue<int, vector<int>, greater<int>> freeRooms;
    vector<int> room(n);
    int opened = 0;
    for (int i : order) {
        while (!busy.empty() && busy.top().first <= s[i]) {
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
