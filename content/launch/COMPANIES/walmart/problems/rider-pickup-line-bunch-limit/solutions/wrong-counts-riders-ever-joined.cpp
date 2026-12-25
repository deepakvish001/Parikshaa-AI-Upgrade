#include <bits/stdc++.h>
using namespace std;

// An event 0 serves; g > 0 is a rider of app g. Return the answers of the serves.
vector<int> serveOrder(int c, const vector<int>& events) {
    vector<deque<int>> bunches;
    bunches.reserve(events.size() + 1);
    vector<int> newest(100001, -1), out;
    size_t front = 0;
    int rider = 0;
    vector<int> ever(events.size() + 1, 0);
    for (int g : events) {
        if (g == 0) {
            if (front == bunches.size()) {
                out.push_back(-1);
                continue;
            }
            out.push_back(bunches[front].front());  // viz: serve
            bunches[front].pop_front();
            if (bunches[front].empty()) front++;
            continue;
        }
        rider++;
        int b = newest[g];
        if (b >= 0 && !bunches[b].empty() && ever[b] < c) {
            ever[b]++;
            bunches[b].push_back(rider);
        } else {
            newest[g] = bunches.size();
            ever[bunches.size()] = 1;
            bunches.push_back(deque<int>(1, rider));  // viz: start
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q, c;
    cin >> q >> c;
    vector<int> events(q);
    for (int& e : events) cin >> e;
    vector<int> out = serveOrder(c, events);
    for (size_t i = 0; i < out.size(); i++) cout << (i ? " " : "") << out[i];
    cout << '\n';
    return 0;
}
