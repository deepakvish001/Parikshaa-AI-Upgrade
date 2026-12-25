#include <bits/stdc++.h>
using namespace std;

// spots[i] is the size of spot i + 1; an event is {1, v, s} or {2, v, 0}.
vector<int> parking(const vector<int>& spots, const vector<array<int, 3>>& events) {
    priority_queue<int, vector<int>, greater<int>> freeSpots[4];
    for (int i = 0; i < (int)spots.size(); i++) freeSpots[spots[i]].push(i + 1);
    vector<int> where(100001, 0), out;
    for (auto& e : events) {
        int v = e[1];
        if (e[0] == 1) {
            int spot = -1;
            for (int s = e[2]; s <= 3; s++) {
                if (!freeSpots[s].empty()) {
                    spot = freeSpots[s].top(); freeSpots[s].pop();  // viz: take
                    where[v] = spot;
                    break;
                }
            }
            out.push_back(spot);
        } else if (where[v]) {
            int spot = where[v];
            where[v] = 0;
            freeSpots[spots[spot - 1]].push(spot);  // viz: give
            out.push_back(spot);
        } else {
            out.push_back(-1);
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> spots(n);
    for (int& s : spots) cin >> s;
    vector<array<int, 3>> events(q);
    for (auto& e : events) {
        e[2] = 0;
        cin >> e[0] >> e[1];
        if (e[0] == 1) cin >> e[2];
    }
    for (int x : parking(spots, events)) cout << x << '\n';
    return 0;
}
